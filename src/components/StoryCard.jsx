import { Link } from 'react-router-dom'
import { formatDate } from '../lib/articles.js'
import { useLanguage } from '../i18n.jsx'

// Uokvirena kartica jedne priče. Cijela kartica je link.
export default function StoryCard({ article, hidden = false }) {
  const { lang, t } = useLanguage()

  return (
    <Link
      to={`/clanak/${article.slug}`}
      className="story-card"
      lang={article.lang}
      aria-hidden={hidden || undefined}
      tabIndex={hidden ? -1 : undefined}
      draggable={false}
    >
      <time className="story-date" dateTime={article.date}>
        {formatDate(article.date, lang)}
      </time>
      <h3 className="story-title">{article.title}</h3>
      {article.excerpt && <p className="story-excerpt">{article.excerpt}</p>}
      <div className="meta story-meta">
        <span>{article.author}</span>
        <span className="dot" aria-hidden="true" />
        <span>{t('article.minutes', article.minutes)}</span>
        {article.fallback && <span className="badge-draft">{article.lang.toUpperCase()}</span>}
        {article.draft && <span className="badge-draft">{t('article.draft')}</span>}
      </div>
    </Link>
  )
}
