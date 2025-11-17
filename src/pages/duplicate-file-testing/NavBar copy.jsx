// import React from 'react'
// import { FiSun, FiMoon } from 'react-icons/fi'
// import SearchBar from '../SearchBar'

// // Navbar contains category links and the search bar. Category links are simple buttons that will dispatch a custom event.
// export default function NavBar({ theme, setTheme }) {
//   const categories = [
//     { key: 'top', label: 'Top' },
//     { key: 'business', label: 'Business' },
//     { key: 'world', label: 'World' },
//     { key: 'politics', label: 'Politics' },
//     { key: 'tech', label: 'Tech' },
//     { key: 'culture', label: 'Culture' }
//   ]

//   function selectCategory(key) {
//     const ev = new CustomEvent('categoryChange', { detail: key })
//     window.dispatchEvent(ev)
//   }

//   return (
//     <header className="bg-white dark:bg-gray-800 border-b dark:border-gray-700">
//       <div className="container mx-auto px-4 py-4 flex items-center justify-between gap-4">
//         <div className="flex items-center gap-6">
//           <h1 className="text-xl font-bold">NewsFeed</h1>
//           <nav className="hidden md:flex items-center gap-2">
//             {categories.map(c => (
//               <button
//                 key={c.key}
//                 onClick={() => selectCategory(c.key)}
//                 className="text-sm px-3 py-1 rounded hover:bg-gray-100 dark:hover:bg-gray-700"
//               >
//                 {c.label}
//               </button>
//             ))}
//           </nav>
//         </div>

//         <div className="flex items-center gap-3 w-full md:w-auto">
//           <div className="flex-1 md:flex-none">
//             <SearchBar />
//           </div>

//           <button
//             aria-label="toggle theme"
//             onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
//             className="p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700"
//           >
//             {theme === 'dark' ? <FiSun /> : <FiMoon />}
//           </button>
//         </div>
//       </div>
//     </header>
//   )
// }
