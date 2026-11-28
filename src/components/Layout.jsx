import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { useLanguage } from '../i18n.jsx'
import LanguageToggle from './LanguageToggle.jsx'

export default function Layout() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const { t } = useLanguage()

  useEffect(() => setOpen(false), [pathname])

  return (
    <div className="site">
      <header className="site-header">
        <div className="wide header-inner">
          <Link to="/" className="brand" aria-label={t('brand.home')}>
            <span className="brand-name">Iskustva</span>
            <span className="brand-script">{t('brand.script')}</span>
          </Link>

          <div className="header-right">
            <LanguageToggle />

            <button
              className={`menu-toggle ${open ? 'is-open' : ''}`}
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-label={t('nav.menu')}
            >
              <span />
              <span />
              <span />
            </button>

            <nav className={`nav ${open ? 'is-open' : ''}`}>
              <NavLink to="/" end>
                {t('nav.articles')}
              </NavLink>
              <NavLink to="/o-nama">{t('nav.about')}</NavLink>
              <NavLink to="/pisi-mi">{t('nav.write')}</NavLink>
            </nav>
          </div>
        </div>
      </header>

      <main className="main">
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="wide footer-inner">
          <div className="brand footer-brand">
            <span className="brand-name">Iskustva</span>
            <span className="brand-script">{t('brand.script')}</span>
          </div>
          <p>
            © {new Date().getFullYear()} · {t('footer.authors')}
          </p>
        </div>
      </footer>
    </div>
  )
}
