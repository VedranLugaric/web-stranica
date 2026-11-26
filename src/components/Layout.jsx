import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'

export default function Layout() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => setOpen(false), [pathname])

  return (
    <div className="site">
      <header className="site-header">
        <div className="wide header-inner">
          <Link to="/" className="brand" aria-label="Iskustva, naslovnica">
            <span className="brand-name">Iskustva</span>
            <span className="brand-script">iz života</span>
          </Link>

          <button
            className={`menu-toggle ${open ? 'is-open' : ''}`}
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-label="Izbornik"
          >
            <span />
            <span />
            <span />
          </button>

          <nav className={`nav ${open ? 'is-open' : ''}`}>
            <NavLink to="/" end>
              Članci
            </NavLink>
            <NavLink to="/o-nama">O nama</NavLink>
          </nav>
        </div>
      </header>

      <main className="main">
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="wide footer-inner">
          <div className="brand footer-brand">
            <span className="brand-name">Iskustva</span>
            <span className="brand-script">iz života</span>
          </div>
          <p>
            © {new Date().getFullYear()} · Pišu Vedran i Claude
          </p>
        </div>
      </footer>
    </div>
  )
}
