import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { articles, getArticle, formatDate } from '../lib/articles.js'
import NotFound from './NotFound.jsx'

export default function Article() {
  const { slug } = useParams()
  const article = getArticle(slug)

  useEffect(() => {
    document.title = article ? `${article.title} · Iskustva` : 'Iskustva'
    return () => {
      document.title = 'Iskustva'
    }
  }, [article])

  if (!article) return <NotFound />

  const index = articles.indexOf(article)
  const newer = articles[index - 1]
  const older = articles[index + 1]

  return (
    <article>
      <header className="article-hero dark">
        <div className="narrow">
          <Link to="/" className="back">
            ← Svi članci
          </Link>
          <p className="eyebrow">{formatDate(article.date)}</p>
          <h1 className="display article-title">{article.title}</h1>
          <div className="meta">
            <span>{article.author}</span>
            <span className="dot" aria-hidden="true" />
            <span>{article.minutes} min čitanja</span>
            {article.updated && (
              <>
                <span className="dot" aria-hidden="true" />
                <span>Ažurirano {formatDate(article.updated)}</span>
              </>
            )}
            {article.draft && <span className="badge-draft">skica</span>}
          </div>
        </div>
      </header>

      <div className="section">
        <div className="narrow">
          <div className="prose">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{article.body}</ReactMarkdown>
          </div>

          {article.tags.length > 0 && (
            <div className="tag-filter article-tags">
              {article.tags.map((t) => (
                <Link key={t} to={`/?oznaka=${encodeURIComponent(t)}#clanci`} className="tag">
                  {t}
                </Link>
              ))}
            </div>
          )}

          <nav className="pager">
            {older ? (
              <Link to={`/clanak/${older.slug}`} className="pager-link">
                <small>← Stariji</small>
                <span>{older.title}</span>
              </Link>
            ) : (
              <span />
            )}
            {newer && (
              <Link to={`/clanak/${newer.slug}`} className="pager-link next">
                <small>Noviji →</small>
                <span>{newer.title}</span>
              </Link>
            )}
          </nav>
        </div>
      </div>
    </article>
  )
}
