import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { getArticles, getArticle, getCategories, formatDate } from '../lib/articles.js'
import { useLanguage } from '../i18n.jsx'
import NotFound from './NotFound.jsx'

export default function Article() {
  const { slug } = useParams()
  const { lang, t } = useLanguage()
  const article = getArticle(slug, lang)

  useEffect(() => {
    document.title = article ? `${article.title} · ${t('meta.title')}` : t('meta.title')
  }, [article, t])

  if (!article) return <NotFound />

  const articles = getArticles(lang)
  const categoryTags = getCategories(lang).map((c) => c.tag)
  const index = articles.indexOf(article)
  const newer = articles[index - 1]
  const older = articles[index + 1]

  return (
    <article>
      <header className="article-hero dark">
        <div className="narrow">
          <Link to="/" className="back">
            {t('article.back')}
          </Link>
          <p className="eyebrow">{formatDate(article.date, lang)}</p>
          <h1 className="display article-title" lang={article.lang}>
            {article.title}
          </h1>
          <div className="meta">
            <span>{article.author}</span>
            <span className="dot" aria-hidden="true" />
            <span>{t('article.minutes', article.minutes)}</span>
            {article.updated && (
              <>
                <span className="dot" aria-hidden="true" />
                <span>
                  {t('article.updated')} {formatDate(article.updated, lang)}
                </span>
              </>
            )}
            {article.draft && <span className="badge-draft">{t('article.draft')}</span>}
          </div>
        </div>
      </header>

      <div className="section">
        <div className="narrow">
          {article.fallback && <p className="notice">{t('article.fallback')}</p>}

          <div className="prose" lang={article.lang}>
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{article.body}</ReactMarkdown>
          </div>

          {article.tags.length > 0 && (
            <div className="tag-filter article-tags">
              {article.tags.map((tag) =>
                // Link samo za oznake koje su nečija primarna kategorija.
                categoryTags.includes(tag) ? (
                  <Link key={tag} to={`/?oznaka=${encodeURIComponent(tag)}#clanci`} className="tag">
                    {tag}
                  </Link>
                ) : (
                  <span key={tag} className="tag tag-plain">
                    {tag}
                  </span>
                ),
              )}
            </div>
          )}

          <nav className="pager">
            {older ? (
              <Link to={`/clanak/${older.slug}`} className="pager-link">
                <small>{t('article.older')}</small>
                <span>{older.title}</span>
              </Link>
            ) : (
              <span />
            )}
            {newer && (
              <Link to={`/clanak/${newer.slug}`} className="pager-link next">
                <small>{t('article.newer')}</small>
                <span>{newer.title}</span>
              </Link>
            )}
          </nav>
        </div>
      </div>
    </article>
  )
}
