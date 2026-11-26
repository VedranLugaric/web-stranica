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
      <section className="hero">
        <h1>Iskustva iz prve ruke</h1>
        <p>
          Mjesto gdje dijelimo ono što smo naučili, isprobali i proživjeli. Bez
          reklama i bez buke, samo članci koje vrijedi pročitati.
        </p>
      </section>

      <section className="toolbar">
        <input
          type="search"
          className="search"
          placeholder="Pretraži članke…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Pretraži članke"
        />
        {allTags.length > 0 && (
          <div className="tag-filter">
            <Link to="/" className={`tag ${!activeTag ? 'active' : ''}`}>
              sve
            </Link>
            {allTags.map((t) => (
              <Link
                key={t}
                to={`/?oznaka=${encodeURIComponent(t)}`}
                className={`tag ${activeTag === t ? 'active' : ''}`}
              >
                #{t}
              </Link>
            ))}
          </div>
        )}
      </section>

      <section className="list">
        {visible.length > 0 ? (
          visible.map((a) => <ArticleCard key={a.slug} article={a} />)
        ) : (
          <p className="empty">Nema članaka koji odgovaraju pretrazi.</p>
        )}
      </section>
    </>
  )
}
