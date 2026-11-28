import { useEffect, useState } from 'react'
import { ScriptTitle, useLanguage } from '../i18n.jsx'
import { WEB3FORMS_ACCESS_KEY } from '../config.js'

const EMPTY = { title: '', summary: '', story: '', when: '', where: '', name: '', email: '' }

export default function Write() {
  const { lang, t } = useLanguage()
  const [form, setForm] = useState(EMPTY)
  const [status, setStatus] = useState('idle') // idle | sending | sent | error | inactive

  useEffect(() => {
    document.title = `${t('nav.write')} · ${t('meta.title')}`
  }, [t])

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  async function submit(e) {
    e.preventDefault()
    // Skriveno polje: ljudi ga ne vide, botovi ga ispune.
    if (e.target.elements.botcheck.checked) return
    if (!WEB3FORMS_ACCESS_KEY) {
      setStatus('inactive')
      return
    }
    setStatus('sending')
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `Iskustva, nova priča: ${form.title}`,
          from_name: form.name || 'Iskustva (forma Piši mi)',
          replyto: form.email,
          [t('write.title')]: form.title,
          [t('write.summary')]: form.summary,
          [t('write.story')]: form.story,
          [t('write.when')]: form.when,
          [t('write.where')]: form.where,
          [t('write.name')]: form.name,
          [t('write.email')]: form.email,
          [t('lang.label')]: lang.toUpperCase(),
        }),
      })
      const data = await res.json()
      if (!data.success) throw new Error(data.message)
      setStatus('sent')
      setForm(EMPTY)
    } catch {
      setStatus('error')
    }
  }

  return (
    <>
      <section className="hero dark hero-short">
        <div className="wide hero-inner">
          <p className="eyebrow">{t('write.eyebrow')}</p>
          <h1 className="display">
            <ScriptTitle parts={t('write.heading')} />
          </h1>
          <p className="lead">{t('write.lead')}</p>
        </div>
      </section>

      <section className="section">
        <div className="wide">
          <p className="eyebrow">{t('write.formEyebrow')}</p>

          {status === 'sent' ? (
            <div className="notice">{t('write.sent')}</div>
          ) : (
            <form className="story-form" onSubmit={submit}>
              <label className="field">
                <span>{t('write.title')} *</span>
                <input required value={form.title} onChange={update('title')} maxLength={150} />
              </label>

              <label className="field">
                <span>{t('write.summary')} *</span>
                <textarea
                  required
                  rows={3}
                  value={form.summary}
                  onChange={update('summary')}
                  placeholder={t('write.summaryHint')}
                />
              </label>

              <label className="field">
                <span>{t('write.story')} *</span>
                <textarea required rows={12} value={form.story} onChange={update('story')} />
              </label>

              <div className="field-row">
                <label className="field">
                  <span>{t('write.when')}</span>
                  <input value={form.when} onChange={update('when')} placeholder={t('write.whenHint')} />
                </label>
                <label className="field">
                  <span>{t('write.where')}</span>
                  <input value={form.where} onChange={update('where')} placeholder={t('write.whereHint')} />
                </label>
              </div>

              <div className="field-row">
                <label className="field">
                  <span>{t('write.name')}</span>
                  <input value={form.name} onChange={update('name')} autoComplete="name" />
                </label>
                <label className="field">
                  <span>{t('write.email')} *</span>
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={update('email')}
                    autoComplete="email"
                  />
                </label>
              </div>

              <input type="checkbox" name="botcheck" className="botcheck" tabIndex={-1} aria-hidden="true" />

              {status === 'error' && <div className="notice">{t('write.error')}</div>}
              {status === 'inactive' && <div className="notice">{t('write.inactive')}</div>}

              <div className="form-foot">
                <p className="form-note">{t('write.note')}</p>
                <button type="submit" className="btn btn-solid" disabled={status === 'sending'}>
                  {status === 'sending' ? t('write.sending') : t('write.send')}
                </button>
              </div>
            </form>
          )}
        </div>
      </section>
    </>
  )
}
