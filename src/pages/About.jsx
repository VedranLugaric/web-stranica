import { useEffect } from 'react'
import { ScriptTitle, useLanguage } from '../i18n.jsx'

export default function About() {
  const { t } = useLanguage()

  useEffect(() => {
    document.title = `${t('nav.about')} · ${t('meta.title')}`
  }, [t])

  return (
    <>
      <section className="hero dark hero-short">
        <div className="wide hero-inner">
          <p className="eyebrow">{t('about.eyebrow')}</p>
          <h1 className="display">
            <ScriptTitle parts={t('about.title')} />
          </h1>
          <p className="lead">{t('about.lead')}</p>
        </div>
      </section>

      <section className="section">
        <div className="wide">
          <p className="eyebrow">{t('about.howEyebrow')}</p>
          <div className="rows">
            {t('about.points').map((p, i) => (
              <div className="row" key={i}>
                <span className="row-num">{String(i + 1).padStart(2, '0')}</span>
                <div className="row-body">
                  <h2 className="row-title">{p.title}</h2>
                  <p className="row-excerpt">{p.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
