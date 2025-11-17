import React from 'react'

export default function ArticleCard({ article }) {
  const date = article.publishedAt ? new Date(article.publishedAt).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }) : ''

  return (
    <article className="border rounded-lg p-4 bg-white dark:bg-gray-800">
      <div className="w-full h-48 bg-gray-200 dark:bg-gray-700 rounded overflow-hidden mb-3">
        {article.urlToImage ? (
          <img alt="thumb" src={article.urlToImage} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-500">No image</div>
        )}
      </div>
      <h3 className="text-lg font-semibold mb-1">{article.title}</h3>
      {article.description && <p className="text-sm text-gray-600 dark:text-gray-300 mb-2 line-clamp-2">{article.description}</p>}
      <div className="text-xs text-gray-500 flex items-center justify-between">
        <span>{date}</span>
        <a href={article.url} rel="noreferrer" className="text-blue-600 hover:underline transition">Read</a>
      </div>
    </article>
  )
}
