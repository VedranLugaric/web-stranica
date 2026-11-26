import { Link } from 'react-router-dom'
import { formatDate } from '../lib/articles.js'
import { useLanguage } from '../i18n.jsx'

export default function ArticleCard({ article, number }) {
  const { lang, t } = useLanguage()

  return (
    <article className="row">
      <span className="row-num">{String(number).padStart(2, '0')}</span>
      <div className="row-body">
        <h2 className="row-title" lang={article.lang}>
          <Link to={`/clanak/${article.slug}`}>{article.title}</Link>
        </h2>
        {article.excerpt && (
          <p className="row-excerpt" lang={article.lang}>
            {article.excerpt}
          </p>
        )}
        <div className="meta">
          <span>{article.author}</span>
          <span className="dot" aria-hidden="true" />
          <time dateTime={article.date}>{formatDate(article.date, lang)}</time>
          <span className="dot" aria-hidden="true" />
          <span>{t('article.minutes', article.minutes)}</span>
          {article.fallback && <span className="badge-draft">{article.lang.toUpperCase()}</span>}
          {article.draft && <span className="badge-draft">{t('article.draft')}</span>}
        </div>
      </div>
      <Link to={`/clanak/${article.slug}`} className="row-arrow" aria-hidden="true" tabIndex={-1}>
        →
      </Link>
    </article>
  )
}
