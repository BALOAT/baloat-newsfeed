import React, { useState, useEffect } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import NewsFeed from './pages/NewsFeed'
import NavBar from './pages/NavBar'
import SecondBar from './pages/SecondBar'
import Footer from './pages/Footer'

export default function App() {
  const [theme, setTheme] = useState('light')

  useEffect(() => {
    if (theme === 'dark') document.documentElement.classList.add('dark')
    else document.documentElement.classList.remove('dark')
  }, [theme])

  return (
    <div className="min-h-screen max-md:max-w-3xl bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors">
      {/* navbar section */}
      <NavBar theme={theme} setTheme={setTheme} />
      {/* search bar section */}
      <SecondBar theme={theme} setTheme={setTheme} />
      {/* main content section */}
      <main className="container mx-auto px-4 py-8">
        <Routes>
          <Route path="/" element={<NewsFeed />} />
          <Route path="/search" element={<NewsFeed />} />
        </Routes>
      </main>
      {/* footer section */}
      <Footer />
    </div>
  )
}

