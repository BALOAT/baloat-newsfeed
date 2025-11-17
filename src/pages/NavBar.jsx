import React, { useState, useEffect } from 'react'
import { FiSun, FiMoon, FiRss, FiBell } from 'react-icons/fi'
import { Link, useLocation } from 'react-router-dom'
import SearchBar from './SearchBar'

// Navbar contains category links and the search bar. Category links now use react-router-dom NavLink.
export default function NavBar({ theme, setTheme }) {
  const categories = [
    { key: 'top', label: 'Top' },
    { key: 'business', label: 'Business' },
    { key: 'world', label: 'World' },
    { key: 'politics', label: 'Politics' },
    { key: 'tech', label: 'Tech' },
    { key: 'culture', label: 'Culture' }
  ]

  const [latestArticles, setLatestArticles] = useState([])
  const [unread, setUnread] = useState(0)
  const [openNotifications, setOpenNotifications] = useState(false)

  useEffect(() => {
    function onLatest(e) {
      const items = (e && e.detail) ? e.detail : []
      setLatestArticles(items)
      setUnread(items.length || 0)
    }
    window.addEventListener('latestArticles', onLatest)
    return () => window.removeEventListener('latestArticles', onLatest)
  }, [])

  return (
    <header className="bg-white dark:bg-gray-800 border-b dark:border-gray-700">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <FiRss size={24} className="text-blue-600" />
            <h1 className="text-xl font-bold">NewsFeed</h1>
          </div>
          <nav className="hidden md:flex items-center gap-2">
            {categories.map(c => {
              const search = new URLSearchParams(useLocation().search)
              const activeCat = search.get('category') || 'all'
              const isActive = activeCat === c.key
              return (
                <Link
                  key={c.key}
                  to={c.key === 'top' ? '/' : `/?category=${encodeURIComponent(c.key)}`}
                  className={`text-sm px-3 py-1 rounded ${isActive ? 'bg-gray-100 dark:bg-gray-700' : 'hover:bg-gray-100 dark:hover:bg-gray-700'}`}
                >
                  {c.label}
                </Link>
              )
            })}
          </nav>
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="flex-1 md:flex-none">
            <SearchBar />
          </div>

        

          <button
            aria-label="toggle theme"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700"
          >
            {theme === 'dark' ? <FiSun /> : <FiMoon />}
          </button>



            {/* Notification bell for latest news */}
          <div className="relative">
            <button
              aria-label="notifications"
              onClick={() => setOpenNotifications(o => !o)}
              className="p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700"
            >
              <FiBell />
            </button>
            {unread > 0 && (
              <span className="absolute -top-0.5 -right-0.5 inline-flex items-center justify-center px-1.5 py-0.5 text-xs font-bold leading-none text-white bg-red-600 rounded-full">{unread}</span>
            )}

            {openNotifications && (
              <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded shadow-lg z-50">
                <div className="p-3 text-sm font-semibold">Latest</div>
                <div className="max-h-56 overflow-y-auto divide-y divide-gray-100 dark:divide-gray-700">
                  {latestArticles.length === 0 ? (
                    <div className="p-3 text-xs text-gray-500">No recent items</div>
                  ) : (
                    latestArticles.map((a, i) => (
                      <a key={a.url + i} href={a.url} rel="noreferrer" className="block px-3 py-2 hover:bg-gray-50 dark:hover:bg-gray-700 text-sm">
                        {a.title}
                      </a>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}


