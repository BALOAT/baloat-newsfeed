const BASE = 'https://newsapi.org/v2'

function getKey() {
  return import.meta.env.VITE_NEWS_API_KEY || ''
}

async function fetchFromNewsAPI(path, params = {}) {
  const key = getKey()
  if (!key) throw new Error('Missing VITE_NEWS_API_KEY in environment')

  const url = new URL(`${BASE}${path}`)
  Object.entries(params).forEach(([k, v]) => {
    if (v !== undefined && v !== null) url.searchParams.set(k, v)
  })
  url.searchParams.set('apiKey', key)

  const res = await fetch(url.toString())
  if (!res.ok) {
    const txt = await res.text()
    throw new Error(`NewsAPI error: ${res.status} ${txt}`)
  }
  return res.json()
}

export async function fetchNews({ category, q }) {
  // If a search query is provided, use everything endpoint
  if (q) {
    return fetchFromNewsAPI('/everything', { q, language: 'en', sortBy: 'publishedAt', pageSize: 20 })
  }

  // top-headlines with optional category
  const params = { country: 'us', pageSize: 12 }
  if (category && category !== 'top') {
    // map known categories to NewsAPI category names
    const map = { tech: 'technology', culture: 'entertainment' }
    if (['business', 'technology', 'entertainment', 'sports', 'science', 'health', 'general'].includes(category)) {
      params.category = category
    } else if (map[category]) {
      params.category = map[category]
    } else {
      // for categories that aren't supported as named categories, use q search
      return fetchFromNewsAPI('/top-headlines', { ...params, q: category })
    }
  }

  return fetchFromNewsAPI('/top-headlines', params)
}

