// Učitava sve Markdown članke iz src/content/articles u trenutku builda.
// Svaki članak je jedna .md datoteka; ime datoteke je ujedno i adresa (slug).

const files = import.meta.glob('../content/articles/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
})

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

export const articles = Object.entries(files)
  .map(([path, raw]) => {
    const slug = path.split('/').pop().replace(/\.md$/, '')
    const { data, body } = parseFrontmatter(raw)
    return {
      slug,
      title: data.title || slug,
      date: data.date || '',
      updated: data.updated || '',
      author: data.author || 'Nepoznat autor',
      tags: Array.isArray(data.tags) ? data.tags : data.tags ? [data.tags] : [],
      excerpt: data.excerpt || '',
      draft: data.draft === 'true',
      minutes: readingTime(body),
      body,
    }
  })
  // Skice (draft: true) vide se samo u lokalnom razvoju, ne na objavljenoj stranici.
  .filter((a) => !a.draft || import.meta.env.DEV)
  .sort((a, b) => (a.date < b.date ? 1 : -1))

export const allTags = [...new Set(articles.flatMap((a) => a.tags))].sort((a, b) =>
  a.localeCompare(b, 'hr'),
)

export function getArticle(slug) {
  return articles.find((a) => a.slug === slug)
}

export function formatDate(iso) {
  if (!iso) return ''
  const d = new Date(iso + 'T00:00:00')
  if (Number.isNaN(d.getTime())) return iso
  return d.toLocaleDateString('hr-HR', { day: 'numeric', month: 'long', year: 'numeric' })
}
