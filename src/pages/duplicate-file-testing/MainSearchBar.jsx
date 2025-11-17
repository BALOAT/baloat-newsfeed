// import { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { FiSearch } from 'react-icons/fi';
// import { fetchNews } from '../utils/api';

// // SearchBar with live dropdown showing matching articles from all categories
// export default function MainSearchBar() {
//   const [q, setQ] = useState('')
//   const [results, setResults] = useState([])
//   const [loading, setLoading] = useState(false)
//   const [showDropdown, setShowDropdown] = useState(false)
//   const navigate = useNavigate()

//   // Fetch matching articles as user types
//   useEffect(() => {
//     if (!q || q.trim().length < 2) {
//       setResults([])
//       setShowDropdown(false)
//       return
//     }

//     setLoading(true)
//     fetchNews({ category: null, q: q.trim() })
//       .then(data => {
//         if (data && data.articles) {
//           setResults(data.articles.slice(0, 8)) // Limit to 8 results
//           setShowDropdown(true)
//         } else {
//           setResults([])
//         }
//       })
//       .catch(err => {
//         console.error('Search error:', err)
//         setResults([])
//       })
//       .finally(() => setLoading(false))
//   }, [q])

//   function onSubmit(e) {
//     e.preventDefault()
//     if (!q || q.trim() === '') return
//     setShowDropdown(false)
//     navigate(`/search?q=${encodeURIComponent(q.trim())}`)
//   }

//   function handleResultClick(article) {
//     // Open article in new tab to preserve search state
//     window.open(article.url, '_blank')
//     setQ('')
//     setResults([])
//     setShowDropdown(false)
//   }

//   return (
//     <div className="w-full flex justify-center py-8">
//        <div className="">
//         <div className="relative w-[96vw] max-w-3xl flex justify-center items-center">
//         <form onSubmit={onSubmit} className="relative w-full flex justify-center">
//           {/* search button left side */}
//           <button 
//             type="submit" 
//             className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400 bg-transparent p-1 rounded transition z-10"
//             aria-label="submit search"
//           >
//             <FiSearch size={20} />
//           </button>
        
//           {/* The search input  */}
//           <input
//             aria-label="search"
//             className="w-full pl-12 pr-5 py-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-base focus:outline-none focus:ring-2 focus:ring-blue-600 shadow-sm placeholder:text-gray-400 dark:placeholder:text-gray-500"
//             placeholder="Search news, topics, or authors..."
//             value={q}
//             onChange={e => setQ(e.target.value)}
//             onFocus={() => q.trim().length >= 2 && setShowDropdown(true)}
//           />
//         </form>

//         {/* Dropdown results */}
//         {showDropdown && (results.length > 0 || loading) && (
//           <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-xl z-50">
//             {loading ? (
//               <div className="p-4 text-center text-base text-gray-500">Loading...</div>
//             ) : results.length > 0 ? (
//               <ul className="max-h-96 overflow-y-auto divide-y divide-gray-100 dark:divide-gray-700">
//                 {results.map((article, idx) => (
//                   <li key={article.url + idx}>
//                     <button
//                       type="button"
//                       onClick={() => handleResultClick(article)}
//                       className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-700 transition text-left"
//                     >
//                       {article.urlToImage && (
//                         <img 
//                           src={article.urlToImage} 
//                           alt="Image thumbnail"
//                           className="w-14 h-14 object-cover rounded-md flex-shrink-0 border border-gray-200 dark:border-gray-700"
//                         />
//                       )}
//                       <div className="flex-1 min-w-0">
//                         <h4 className="text-sm font-semibold line-clamp-2 mb-1">{article.title}</h4>
//                         <p className="text-xs text-gray-500 dark:text-gray-400">
//                           {article.source?.name || 'Unknown'}
//                         </p>
//                       </div>
//                     </button>
//                   </li>
//                 ))}
//               </ul>
//             ) : (
//               <div className="p-4 text-center text-base text-gray-500">No articles found</div>
//             )}
//           </div>
//         )}
//       </div>
//        </div>
//     </div>
//   )
// }

