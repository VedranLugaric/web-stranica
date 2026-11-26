import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="not-found">
      <h1>Stranica nije pronađena</h1>
      <p>Članak koji tražiš ne postoji ili je premješten.</p>
      <Link to="/" className="button">
        Natrag na članke
      </Link>
    </section>
  )
}
