import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="hero dark hero-short">
      <div className="wide hero-inner">
        <p className="eyebrow">Greška 404</p>
        <h1 className="display">
          Ovdje <span className="script">nema</span> ničega.
        </h1>
        <p className="lead">Članak koji tražiš ne postoji ili je premješten.</p>
        <div className="actions">
          <Link to="/" className="btn">
            Natrag na članke
          </Link>
        </div>
      </div>
    </section>
  )
}
