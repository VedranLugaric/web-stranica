import { Link } from 'react-router-dom'
import { formatDate } from '../lib/articles.js'

export default function ArticleCard({ article }) {
  return (
    <article className="card">
      <div className="meta">
        <span>{article.author}</span>
        <span aria-hidden="true">·</span>
        <time dateTime={article.date}>{formatDate(article.date)}</time>
        <span aria-hidden="true">·</span>
        <span>{article.minutes} min čitanja</span>
        {article.draft && <span className="badge-draft">skica</span>}
      </div>
      <h2 className="card-title">
        <Link to={`/clanak/${article.slug}`}>{article.title}</Link>
      </h2>
      {article.excerpt && <p className="card-excerpt">{article.excerpt}</p>}
      {article.tags.length > 0 && (
        <ul className="tags">
          {article.tags.map((t) => (
            <li key={t}>
              <Link to={`/?oznaka=${encodeURIComponent(t)}`} className="tag">
                #{t}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </article>
  )
}
