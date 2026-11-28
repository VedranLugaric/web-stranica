import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { getArticles, getCategories } from '../lib/articles.js'
import { ScriptTitle, useLanguage } from '../i18n.jsx'
import CategoryCarousel from '../components/CategoryCarousel.jsx'

export default function Home() {
  const { lang, t } = useLanguage()
  const [params, setParams] = useSearchParams()
  const [query, setQuery] = useState('')

  const categories = getCategories(lang)
  // Može ih biti odabrano više. Oznake su prevedene, pa one s drugog jezika ovdje ne postoje.
  const selected = params.getAll('oznaka').filter((tag) => categories.some((c) => c.tag === tag))

  useEffect(() => {
    document.title = t('meta.title')
  }, [t])

  function toggle(tag) {
    const next = selected.includes(tag) ? selected.filter((s) => s !== tag) : [...selected, tag]
    setParams(next.map((s) => ['oznaka', s]), { replace: true })
  }

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    // Bez odabira ("Sve") priča je samo u svojoj prvoj (primarnoj) kategoriji.
    // Kad su kategorije odabrane, priča se prikazuje u svakoj odabranoj kojoj pripada.
    const all = getArticles(lang)
    return categories
      .filter((c) => selected.length === 0 || selected.includes(c.tag))
      .map((c) => ({
        ...c,
        articles: selected.length === 0 ? c.articles : all.filter((a) => a.tags.includes(c.tag)),
      }))
      .map((c) => ({
        ...c,
        articles: q
          ? c.articles.filter(
              (a) =>
                a.title.toLowerCase().includes(q) ||
                a.excerpt.toLowerCase().includes(q) ||
                a.body.toLowerCase().includes(q),
            )
          : c.articles,
      }))
      .filter((c) => c.articles.length > 0)
  }, [lang, categories, selected.join('|'), query])

  return (
    <>
      <section className="hero dark">
        <div className="wide hero-inner">
          <p className="eyebrow">{t('home.eyebrow')}</p>
          <h1 className="display">
            <ScriptTitle parts={t('home.title')} />
          </h1>
          <p className="lead">{t('home.lead')}</p>
          <div className="actions">
            <a href="#clanci" className="btn">
              {t('home.read')}
            </a>
            <Link to="/o-nama" className="btn btn-line">
              {t('home.about')}
            </Link>
          </div>
        </div>
      </section>

      <section className="section" id="clanci">
        <div className="wide">
          <div className="section-head">
            <div>
              <p className="eyebrow">{t('home.listEyebrow')}</p>
              <h2 className="heading">
                <ScriptTitle parts={t('home.listTitle')} />
              </h2>
            </div>
            <input
              type="search"
              className="search"
              placeholder={t('home.search')}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label={t('home.search')}
            />
          </div>

          <div className="tag-filter" role="group" aria-label={t('home.filterLabel')}>
            <button
              type="button"
              className={`tag ${selected.length === 0 ? 'active' : ''}`}
              aria-pressed={selected.length === 0}
              onClick={() => setParams([], { replace: true })}
            >
              {t('home.all')}
            </button>
            {categories.map(({ tag }) => (
              <button
                key={tag}
                type="button"
                className={`tag ${selected.includes(tag) ? 'active' : ''}`}
                aria-pressed={selected.includes(tag)}
                onClick={() => toggle(tag)}
              >
                {tag || t('home.uncategorized')}
              </button>
            ))}
          </div>
        </div>

        {visible.length > 0 ? (
          visible.map((c, i) => (
            <div className="category" key={c.tag}>
              <div className="wide">
                <h3 className="category-title">
                  <span className="category-name">{c.tag || t('home.uncategorized')}</span>
                  <span className="category-count">{t('home.count', c.articles.length)}</span>
                </h3>
                <CategoryCarousel articles={c.articles} reverse={i % 2 === 1} />
              </div>
            </div>
          ))
        ) : (
          <div className="wide">
            <p className="empty">{t('home.empty')}</p>
          </div>
        )}
      </section>
    </>
  )
}
