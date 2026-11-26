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
    <article className="article">
      <Link to="/" className="back">
        ← Svi članci
      </Link>

      <header className="article-header">
        <h1>{article.title}</h1>
        <div className="meta">
          <span>{article.author}</span>
          <span aria-hidden="true">·</span>
          <time dateTime={article.date}>{formatDate(article.date)}</time>
          <span aria-hidden="true">·</span>
          <span>{article.minutes} min čitanja</span>
          {article.draft && <span className="badge-draft">skica</span>}
        </div>
        {article.updated && (
          <p className="updated">Ažurirano {formatDate(article.updated)}</p>
        )}
      </header>

      <div className="prose">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>{article.body}</ReactMarkdown>
      </div>

      {article.tags.length > 0 && (
        <ul className="tags article-tags">
          {article.tags.map((t) => (
            <li key={t}>
              <Link to={`/?oznaka=${encodeURIComponent(t)}`} className="tag">
                #{t}
              </Link>
            </li>
          ))}
        </ul>
      )}

      <nav className="pager">
        {older ? (
          <Link to={`/clanak/${older.slug}`} className="pager-link">
            <small>Stariji</small>
            <span>{older.title}</span>
          </Link>
        ) : (
          <span />
        )}
        {newer && (
          <Link to={`/clanak/${newer.slug}`} className="pager-link next">
            <small>Noviji</small>
            <span>{newer.title}</span>
          </Link>
        )}
      </nav>
    </article>
  )
}
