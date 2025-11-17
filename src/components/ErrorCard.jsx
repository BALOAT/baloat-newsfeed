import React from 'react'

export default function ErrorCard({ message }) {
  return (
    <div className="p-6 bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-700 rounded">
      <h3 className="text-red-700 dark:text-red-300 font-semibold">Error</h3>
      <p className="text-sm text-red-600 dark:text-red-200 mt-2">{message}</p>
    </div>
  )
}
