import { Link } from 'react-router-dom'
import { formatDate } from '../lib/articles.js'

export default function ArticleCard({ article, number }) {
  return (
    <article className="row">
      <span className="row-num">{String(number).padStart(2, '0')}</span>
      <div className="row-body">
        <h2 className="row-title">
          <Link to={`/clanak/${article.slug}`}>{article.title}</Link>
        </h2>
        {article.excerpt && <p className="row-excerpt">{article.excerpt}</p>}
        <div className="meta">
          <span>{article.author}</span>
          <span className="dot" aria-hidden="true" />
          <time dateTime={article.date}>{formatDate(article.date)}</time>
          <span className="dot" aria-hidden="true" />
          <span>{article.minutes} min čitanja</span>
          {article.draft && <span className="badge-draft">skica</span>}
        </div>
      </div>
      <Link to={`/clanak/${article.slug}`} className="row-arrow" aria-hidden="true" tabIndex={-1}>
        →
      </Link>
    </article>
  )
}
