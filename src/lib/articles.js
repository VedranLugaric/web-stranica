// Učitava sve Markdown članke u trenutku builda.
// Struktura: src/content/articles/<jezik>/<slug>.md
// Isti slug (ime datoteke) u mapama hr/ i en/ znači isti članak na dva jezika.

const files = import.meta.glob('../content/articles/*/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
})

const SOURCE_LANG = 'hr'

// Jednostavan parser za frontmatter blok na vrhu datoteke:
// ---
// title: Naslov
// tags: [putovanja, savjeti]
// ---
function parseFrontmatter(raw) {
  const text = raw.replace(/^﻿/, '').replace(/\r\n/g, '\n')
  const match = text.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/)
  if (!match) return { data: {}, body: text }

  const data = {}
  for (const line of match[1].split('\n')) {
    const idx = line.indexOf(':')
    if (idx === -1) continue
    const key = line.slice(0, idx).trim()
    let value = line.slice(idx + 1).trim()
    if (value.startsWith('[') && value.endsWith(']')) {
      value = value
        .slice(1, -1)
        .split(',')
        .map((v) => v.trim().replace(/^["']|["']$/g, ''))
        .filter(Boolean)
    } else {
      value = value.replace(/^["']|["']$/g, '')
    }
    data[key] = value
  }
  return { data, body: match[2] }
}

function readingTime(body) {
  const words = body.trim().split(/\s+/).length
  return Math.max(1, Math.round(words / 200))
}

// byLang = { hr: { slug: članak }, en: { slug: članak } }
const byLang = {}
for (const [path, raw] of Object.entries(files)) {
  const parts = path.split('/')
  const lang = parts[parts.length - 2]
  const slug = parts[parts.length - 1].replace(/\.md$/, '')
  const { data, body } = parseFrontmatter(raw)
  const article = {
    slug,
    lang,
    title: data.title || slug,
    date: data.date || '',
    updated: data.updated || '',
    author: data.author || '',
    tags: Array.isArray(data.tags) ? data.tags : data.tags ? [data.tags] : [],
    excerpt: data.excerpt || '',
    draft: data.draft === 'true',
    minutes: readingTime(body),
    body,
  }
  // Skice (draft: true) vide se samo u lokalnom razvoju, ne na objavljenoj stranici.
  if (article.draft && !import.meta.env.DEV) continue
  ;(byLang[lang] ||= {})[slug] = article
}

const allSlugs = [...new Set(Object.values(byLang).flatMap((m) => Object.keys(m)))]

// Članci za odabrani jezik. Ako prijevod ne postoji, uzima se izvorna verzija
// i označava s fallback: true kako bi stranica mogla to napomenuti.
const cache = {}
export function getArticles(lang) {
  if (cache[lang]) return cache[lang]
  const list = allSlugs
    .map((slug) => {
      const own = byLang[lang]?.[slug]
      if (own) return { ...own, fallback: false }
      const source = byLang[SOURCE_LANG]?.[slug] || Object.values(byLang).find((m) => m[slug])?.[slug]
      return source ? { ...source, fallback: true } : null
    })
    .filter(Boolean)
    .sort((a, b) => (a.date === b.date ? b.slug.localeCompare(a.slug) : a.date < b.date ? 1 : -1))
  cache[lang] = list
  return list
}

export function getTags(lang) {
  const locale = lang === 'hr' ? 'hr' : 'en'
  return [...new Set(getArticles(lang).flatMap((a) => a.tags))].sort((a, b) =>
    a.localeCompare(b, locale),
  )
}

export function getArticle(slug, lang) {
  return getArticles(lang).find((a) => a.slug === slug)
}

export function formatDate(iso, lang) {
  if (!iso) return ''
  const d = new Date(iso + 'T00:00:00')
  if (Number.isNaN(d.getTime())) return iso
  return d.toLocaleDateString(lang === 'en' ? 'en-GB' : 'hr-HR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

// Kategorije: svaki članak pripada samo svojoj prvoj (primarnoj) oznaci.
// Redoslijed kategorija prati najnoviji članak u njoj, pa su svježe kategorije na vrhu.
const categoryCache = {}
export function getCategories(lang) {
  if (categoryCache[lang]) return categoryCache[lang]
  const groups = new Map()
  for (const article of getArticles(lang)) {
    const tag = article.tags[0] || ''
    if (!groups.has(tag)) groups.set(tag, [])
    groups.get(tag).push(article)
  }
  const list = [...groups.entries()].map(([tag, articles]) => ({ tag, articles }))
  categoryCache[lang] = list
  return list
}
