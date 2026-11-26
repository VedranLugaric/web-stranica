import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { getArticles, getTags } from '../lib/articles.js'
import { ScriptTitle, useLanguage } from '../i18n.jsx'
import ArticleCard from '../components/ArticleCard.jsx'

export default function Home() {
  const { lang, t } = useLanguage()
  const [params] = useSearchParams()
  const [query, setQuery] = useState('')

  const articles = getArticles(lang)
  const tags = getTags(lang)
  // Oznake su prevedene, pa oznaka s drugog jezika ovdje ne postoji i ne filtrira.
  const tagParam = params.get('oznaka')
  const activeTag = tags.includes(tagParam) ? tagParam : null

  useEffect(() => {
    document.title = t('meta.title')
  }, [t])

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    return articles.filter((a) => {
      if (activeTag && !a.tags.includes(activeTag)) return false
      if (!q) return true
      return (
        a.title.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q) ||
        a.body.toLowerCase().includes(q)
      )
    })
  }, [articles, activeTag, query])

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

          {tags.length > 0 && (
            <div className="tag-filter">
              <Link to="/#clanci" className={`tag ${!activeTag ? 'active' : ''}`}>
                {t('home.all')}
              </Link>
              {tags.map((tag) => (
                <Link
                  key={tag}
                  to={`/?oznaka=${encodeURIComponent(tag)}#clanci`}
                  className={`tag ${activeTag === tag ? 'active' : ''}`}
                >
                  {tag}
                </Link>
              ))}
            </div>
          )}

          <div className="rows">
            {visible.length > 0 ? (
              visible.map((a, i) => <ArticleCard key={a.slug} article={a} number={i + 1} />)
            ) : (
              <p className="empty">{t('home.empty')}</p>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
