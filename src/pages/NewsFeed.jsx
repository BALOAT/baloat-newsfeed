import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { fetchNews } from '../utils/api';
import Loader from '../components/Loader';
import ErrorCard from '../components/ErrorCard';
import ArticleCard from '../components/ArticleCard';

function useQuery() {
  return new URLSearchParams(useLocation().search)
}

function shuffleArray(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
}

export default function NewsFeed() {
  const query = useQuery()
  const q = query.get('q')
  const category = query.get('category') || null

  const [articles, setArticles] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    let mounted = true
    setLoading(true)
    setError(null)
    setArticles([])

    fetchNews({ category, q })
      .then(data => {
        if (!mounted) return
        if (data && data.articles) {
          // shuffle to provide random order
          const list = [...data.articles]
          shuffleArray(list)
          setArticles(list)
          // notify navbar (or any listener) about latest articles (deduplicated)
          try {
            const seen = new Set()
            const latest = []
            for (const article of list) {
              if (!seen.has(article.url)) {
                seen.add(article.url)
                latest.push(article)
                if (latest.length >= 5) break
              }
            }
            window.dispatchEvent(new CustomEvent('latestArticles', { detail: latest }))
          } catch (err) {
            // ignore
          }
        } else setArticles([])
      })
      .catch(err => {
        if (!mounted) return
        setError(err.message || 'Failed to fetch news')
      })
      .finally(() => mounted && setLoading(false))

    return () => {
      mounted = false
    }
  }, [category, q])

  if (loading) return <Loader />
  if (error) return <ErrorCard message={error} />

  if (!articles || articles.length === 0) {
    return <p className="text-center font-semibold text-2xl">No articles found.</p>
  }

  // pick hero as first (randomized) and next 6 as recent
  const hero = articles[0]
  const recent = articles.slice(1, 7)

  return (
    <div className="space-y-8">
      {/* Hero latest */}
      {hero && (
        <section
          className="rounded-lg overflow-hidden relative h-72 md:h-96 bg-cover bg-center bg-no-repeat hero-overlay"
          style={{ backgroundImage: `url(${hero.urlToImage || ''})` }}
        >
          <div className="absolute inset-0 hero-overlay" />
          <div className="absolute inset-0 flex items-end p-6">
            <div className="max-w-2xl text-white">
              <h1 className="text-2xl md:text-4xl font-extrabold leading-tight">{hero.title}</h1>
              {hero.description && <p className="mt-2 text-sm md:text-base line-clamp-2">{hero.description}</p>}
              <div className="mt-4">
                <a
                  href={hero.url}
                  rel="noreferrer"
                  className="inline-block bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
                >
                  Read more
                </a>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Recent grid */}
      <section>
        <h2 className="text-xl font-semibold mb-4">Recent Articles</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {recent.map((a, idx) => (
            <ArticleCard key={a.url + idx} article={a} />
          ))}
        </div>
      </section>
    </div>
  )
}

