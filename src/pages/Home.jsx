import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { articles, allTags } from '../lib/articles.js'
import ArticleCard from '../components/ArticleCard.jsx'

export default function Home() {
  const [params] = useSearchParams()
  const activeTag = params.get('oznaka')
  const [query, setQuery] = useState('')

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    return articles.filter((a) => {
      if (activeTag && !a.tags.includes(activeTag)) return false
      if (!q) return true
      return (
        a.title.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q) ||
        a.body.toLowerCase().includes(q)
      )
    })
  }, [activeTag, query])

  return (
    <>
      <section className="hero dark">
        <div className="wide hero-inner">
          <p className="eyebrow">Članci i zapisi</p>
          <h1 className="display">
            Iskustva iz prve <span className="script">ruke</span>,
            <br />
            zapisana <span className="script">bez</span> uljepšavanja.
          </h1>
          <p className="lead">
            Mjesto gdje dijelimo ono što smo naučili, isprobali i proživjeli. Bez
            reklama i bez buke, samo članci koje vrijedi pročitati.
          </p>
          <div className="actions">
            <a href="#clanci" className="btn">
              Čitaj članke
            </a>
            <Link to="/o-nama" className="btn btn-line">
              O nama
            </Link>
          </div>
        </div>
      </section>

      <section className="section" id="clanci">
        <div className="wide">
          <div className="section-head">
            <div>
              <p className="eyebrow">Svi članci</p>
              <h2 className="heading">
                Što smo <span className="script">naučili</span> do sada
              </h2>
            </div>
            <input
              type="search"
              className="search"
              placeholder="Pretraži članke"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Pretraži članke"
            />
          </div>

          {allTags.length > 0 && (
            <div className="tag-filter">
              <Link to="/#clanci" className={`tag ${!activeTag ? 'active' : ''}`}>
                Sve
              </Link>
              {allTags.map((t) => (
                <Link
                  key={t}
                  to={`/?oznaka=${encodeURIComponent(t)}#clanci`}
                  className={`tag ${activeTag === t ? 'active' : ''}`}
                >
                  {t}
                </Link>
              ))}
            </div>
          )}

          <div className="rows">
            {visible.length > 0 ? (
              visible.map((a, i) => <ArticleCard key={a.slug} article={a} number={i + 1} />)
            ) : (
              <p className="empty">Nema članaka koji odgovaraju pretrazi.</p>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
