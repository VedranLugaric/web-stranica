import { LANGUAGES, useLanguage } from '../i18n.jsx'

export default function LanguageToggle() {
  const { lang, setLang, t } = useLanguage()

  return (
    <div className="lang-toggle" role="group" aria-label={t('lang.label')}>
      {LANGUAGES.map((code) => (
        <button
          key={code}
          type="button"
          className={lang === code ? 'active' : ''}
          aria-pressed={lang === code}
          lang={code}
          onClick={() => setLang(code)}
        >
          {code.toUpperCase()}
        </button>
      ))}
      <span
        className="lang-thumb"
        aria-hidden="true"
        style={{ transform: `translateX(${LANGUAGES.indexOf(lang) * 100}%)` }}
      />
    </div>
  )
}
