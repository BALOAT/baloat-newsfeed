import React from "react";
import { FiSun, FiMoon, FiRss } from "react-icons/fi";
import { Link, useLocation } from "react-router-dom";
import MainSearchBar from "./MainSearchBar";

// Navbar contains category links and the search bar. Category links now use react-router-dom NavLink.
export default function SecondBar({ theme, setTheme }) {
  const categories = [
    { key: "all", label: "All" },
    { key: "top", label: "Top" },
    { key: "business", label: "Business" },
    { key: "world", label: "World" },
    { key: "politics", label: "Politics" },
    { key: "tech", label: "Tech" },
    { key: "culture", label: "Culture" },
  ];
  const location = useLocation();
  const search = new URLSearchParams(location.search);
  const activeCat = search.get("category") || "all";

  return (
    <>
      <main className="flex md:flex-col items-center justify-center bg-white dark:bg-gray-800 border-b dark:border-gray-700 py-4">
        {/* seach implemantation */}
        <div className="flex items-center gap-2 w-full md:w-auto">
          <div className="flex-1 md:flex md:justify-center">
            <MainSearchBar />
          </div>
        </div>

        <section className="bg-white dark:bg-gray-800 border-b dark:border-gray-700">
          <div className="container mx-auto px-4 py-4 flex items-center justify-between gap-4">
            <div className="flex items-center gap-6">
              <nav className="hidden md:flex items-center gap-2">
                {categories.map((c) => {
                  const isActive = activeCat === c.key;
                  return (
                    <Link
                      key={c.key}
                      to={
                        c.key === "all"
                          ? "/"
                          : `/?category=${encodeURIComponent(c.key)}`
                      }
                      className={`text-sm px-3 py-1 ${
                        isActive
                          ? "rounded-full bg-blue-800 dark:bg-gray-700"
                          : "rounded hover:bg-gray-100 dark:hover:bg-gray-700"
                      }`}
                    >
                      {c.label}
                    </Link>
                  );
                })}
              </nav>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
