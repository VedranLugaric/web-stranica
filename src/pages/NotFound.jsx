import { Link } from 'react-router-dom'
import { ScriptTitle, useLanguage } from '../i18n.jsx'

export default function NotFound() {
  const { t } = useLanguage()

  return (
    <section className="hero dark hero-short">
      <div className="wide hero-inner">
        <p className="eyebrow">{t('notFound.eyebrow')}</p>
        <h1 className="display">
          <ScriptTitle parts={t('notFound.title')} />
        </h1>
        <p className="lead">{t('notFound.lead')}</p>
        <div className="actions">
          <Link to="/" className="btn">
            {t('notFound.back')}
          </Link>
        </div>
      </div>
    </section>
  )
}
