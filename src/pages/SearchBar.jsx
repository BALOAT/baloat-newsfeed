import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { FiSearch } from 'react-icons/fi'
import { fetchNews } from '../utils/api'

// SearchBar with live dropdown showing matching articles from all categories
export default function SearchBar() {
  const [q, setQ] = useState('')
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [showDropdown, setShowDropdown] = useState(false)
  const navigate = useNavigate()

  // Fetch matching articles as user types
  useEffect(() => {
    if (!q || q.trim().length < 2) {
      setResults([])
      setShowDropdown(false)
      return
    }

    setLoading(true)
    fetchNews({ category: null, q: q.trim() })
      .then(data => {
        if (data && data.articles) {
          setResults(data.articles.slice(0, 8)) // Limit to 8 results
          setShowDropdown(true)
        } else {
          setResults([])
        }
      })
      .catch(err => {
        console.error('Search error:', err)
        setResults([])
      })
      .finally(() => setLoading(false))
  }, [q])

  function onSubmit(e) {
    e.preventDefault()
    if (!q || q.trim() === '') return
    setShowDropdown(false)
    navigate(`/search?q=${encodeURIComponent(q.trim())}`)
  }

  function handleResultClick(article) {
    // Open article in new tab to preserve search state
    // window.open(article.url, '_blank', 'noopener,noreferrer')
    window.open(article.url )
    setQ('')
    setResults([])
    setShowDropdown(false)
  }

  return (
    <div className="relative w-full">
      <form onSubmit={onSubmit} className="relative w-full">
        <input
          aria-label="search"
          className="w-full md:w-80 px-3 py-2 pr-10 rounded border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
          placeholder="Search headlines, topics, authors..."
          value={q}
          onChange={e => setQ(e.target.value)}
          onFocus={() => q.trim().length >= 2 && setShowDropdown(true)}
        />
        <button 
          type="submit" 
          className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400"
          aria-label="submit search"
        >
          <FiSearch size={18} />
        </button>
      </form>

      {/* Dropdown results */}
      {showDropdown && (results.length > 0 || loading) && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded shadow-lg z-50 md:w-80">
          {loading ? (
            <div className="p-3 text-center text-sm text-gray-500">Loading...</div>
          ) : results.length > 0 ? (
            <ul className="max-h-80 overflow-y-auto">
              {results.map((article, idx) => (
                <li key={article.url + idx}>
                  <button
                    type="button"
                    onClick={() => handleResultClick(article)}
                    className="w-full text-left px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 border-b border-gray-100 dark:border-gray-700 last:border-b-0 transition"
                  >
                    <div className="flex gap-2">
                      {article.urlToImage && (
                        <img 
                          src={article.urlToImage} 
                          alt=""
                          className="w-12 h-12 object-cover rounded flex-shrink-0"
                        />
                      )}
                      <div className="flex-1 min-w-0">
                        <h4 className="text-xs font-semibold line-clamp-2">{article.title}</h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                          {article.source?.name || 'Unknown'}
                        </p>
                      </div>
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <div className="p-3 text-center text-sm text-gray-500">No articles found</div>
          )}
        </div>
      )}
    </div>
  )
}

