import { Link, NavLink, Outlet } from 'react-router-dom'

export default function Layout() {
  return (
    <div className="site">
      <header className="site-header">
        <div className="container header-inner">
          <Link to="/" className="brand">
            <span className="brand-mark">I</span>
            <span className="brand-name">Iskustva</span>
          </Link>
          <nav className="nav">
            <NavLink to="/" end>
              Članci
            </NavLink>
            <NavLink to="/o-nama">O nama</NavLink>
          </nav>
        </div>
      </header>

      <main className="container main">
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="container">
          <p>© {new Date().getFullYear()} Iskustva · Pišu Vedran i Claude</p>
        </div>
      </footer>
    </div>
  )
}
