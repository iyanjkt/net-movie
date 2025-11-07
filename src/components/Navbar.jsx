import { useEffect, useRef, useState } from "react";
import { useMovies } from "../context/UseMovieContext";
import { getImageUrl, searchMovies } from "../services/api";
import { Link } from "react-router-dom";

const Navbar = () => {
  const { openMovieDetails } = useMovies();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const [isFocus, setIsFocus] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResult, setSearchResult] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [showSearchResult, setShowSearchResult] = useState(false);
  const searchContainerRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    const handleSearch = async () => {
      if (searchQuery.trim().length > 2) {
        setIsSearching(true);
        try {
          const result = await searchMovies(searchQuery);
          setSearchResult(result ? result.slice(0, 5) : []);
        } catch (error) {
          console.error("Error Searching Movies:", error);
        } finally {
          setIsSearching(false);
          setShowSearchResult(true);
        }
      } else {
        setSearchResult([]);
        setShowSearchResult(false);
      }
    };
    const debounceTimer = setTimeout(() => {
      handleSearch();
    }, 500);

    return () => {
      clearTimeout(debounceTimer);
    };
  }, [searchQuery]);

  const handleSearchFocus = () => {
    if (searchQuery.trim().length > 2 && searchResult.length > 0) {
      setShowSearchResult(true);
    }
  };

  const handleClickOutSide = (e) => {
    if (
      searchContainerRef.current &&
      !searchContainerRef.current.contains(e.target)
    ) {
      setShowSearchResult(false);
      setIsFocus(false);
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutSide);
    return () => {
      document.removeEventListener("mousedown", handleClickOutSide);
    };
  }, []);

  const handleMovieSelect = (movieId) => {
    openMovieDetails(movieId);
    setSearchQuery("");
    setShowSearchResult(false);
    setIsFocus(false);
  };

  return (
    <header
      className={`fixed flex w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-neutral-900/90 backdrop-blur-md shadow-lg"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 py-4 ">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <a href="#" className="flex items-center">
              <span className="text-purple-500 font-bold md:text-3xl text-2xl">
                Net<span className="text-white">Movie</span>
              </span>
            </a>
          </div>
          {/* Menu Navbar */}
          <nav className="lg:flex space-x-8 hidden">
            <a
              href="#"
              className="text-white hover:text-purple-400 transition-all font-medium"
            >
              Home
            </a>
            <a
              href="#trending"
              to="/trending"
              className="text-white hover:text-purple-400 transition-all font-medium"
            >
              Trending
            </a>
            <a
              href="#popular"
              className="text-white hover:text-purple-400 transition-all font-medium"
            >
              Popular
            </a>
            <a
              href="#top-rated"
              className="text-white hover:text-purple-400 transition-all font-medium"
            >
              Top Rated
            </a>
            <a
              href="#footer"
              className="text-white hover:text-purple-400 transition-all font-medium"
            >
              Contact
            </a>
          </nav>

          {/* Desktop Search */}
          <div
            className="lg:block relative search-container"
            ref={searchContainerRef}
          >
            <div className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                }}
                onFocus={() => {
                  handleSearchFocus(), setIsFocus(true);
                }}
                placeholder="Search movies..."
                className="bg-neutral-800/80 text-white px-4 py-2 rounded-full text-sm md:w-48 w-40 md:focus:w-64 focus:w-46 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-purple-500/50"
                onBlur={() => setIsFocus(false)}
              />
            </div>
            {/* Conditional Rendering */}
            <div
              className="absolute right-3 top-2.5"
              onClick={() => setSearchQuery("")}
            >
              {!isFocus ? (
                <svg
                  className="w-4 h-4 text-neutral-400/75"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                >
                  <path
                    fill="currentColor"
                    d="M9.5 16q-2.725 0-4.612-1.888T3 9.5t1.888-4.612T9.5 3t4.613 1.888T16 9.5q0 1.1-.35 2.075T14.7 13.3l5.6 5.6q.275.275.275.7t-.275.7t-.7.275t-.7-.275l-5.6-5.6q-.75.6-1.725.95T9.5 16m0-2q1.875 0 3.188-1.312T14 9.5t-1.312-3.187T9.5 5T6.313 6.313T5 9.5t1.313 3.188T9.5 14"
                  ></path>
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-4 h-4 text-neutral-400/75 hover:text-neutral-200 hover:scale-110 transition-all duration-300"
                  viewBox="0 0 24 24"
                >
                  <g fill="currentColor" fillRule="evenodd" clipRule="evenodd">
                    <path d="M5.47 5.47a.75.75 0 0 1 1.06 0l12 12a.75.75 0 1 1-1.06 1.06l-12-12a.75.75 0 0 1 0-1.06"></path>
                    <path d="M18.53 5.47a.75.75 0 0 1 0 1.06l-12 12a.75.75 0 0 1-1.06-1.06l12-12a.75.75 0 0 1 1.06 0"></path>
                  </g>
                </svg>
              )}
            </div>

            {/* Search Result Dropdown Conditional Rendering */}
            {showSearchResult && searchResult && searchResult.length > 0 && (
              <div className="absolute mt-2 w-72 md:ml-0 -ml-20 bg-neutral-800 rounded-lg shadow-lg overflow-hidden z-50">
                <ul className="divide-y divide-neutral-700">
                  {searchResult.map((movie) => {
                    return (
                      <li key={movie.id} className="hover:bg-neutral-700">
                        <button
                          className="flex items-center p-3 w-full text-left"
                          onClick={() => handleMovieSelect(movie.id)}
                        >
                          <div className="w-10 h-10 bg-neutral-700 rounded overflow-hidden shrink-0">
                            {/* Conditional Rendering */}
                            {movie.poster_path ? (
                              <img
                                src={getImageUrl(movie.poster_path, "w92")}
                                alt={movie.title}
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-neutral-500 text-xs">
                                <p className="text-center">No Image</p>
                              </div>
                            )}
                          </div>

                          <div className="ml-3 flex-1">
                            <p className="text-sm font-medium text-white truncate">
                              {movie.title}
                            </p>
                            <p className="text-xs text-neutral-400">
                              {movie.release_date?.split("-")[0] || "N/A"}
                            </p>
                          </div>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}

            {/* Conditional Rendering */}
            {showSearchResult &&
              searchQuery.trim().length > 2 &&
              (!searchResult || searchResult.length === 0) &&
              !isSearching && (
                <div className="absolute mt-2 w-72 bg-neutral-800 rounded-lg shadow-lg overflow-hidden z-50">
                  <div className="p-4 text-center text-neutral-400 text-sm">
                    No movies found matching....
                  </div>
                </div>
              )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-white cursor-pointer"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {/* Conditional Rendering */}
            {isMobileMenuOpen ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width={24}
                height={24}
                viewBox="0 0 15 15"
              >
                <path
                  fill="currentColor"
                  d="M12.225 2.082a.5.5 0 0 1 .693.694l-.064.078L8.207 7.5l4.647 4.647l.064.078a.5.5 0 0 1-.693.693l-.078-.064L7.5 8.207l-4.646 4.647a.5.5 0 1 1-.707-.707L6.793 7.5L2.147 2.854l-.065-.078a.5.5 0 0 1 .694-.694l.078.065L7.5 6.793l4.647-4.646z"
                ></path>
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width={24}
                height={24}
                viewBox="0 0 24 24"
              >
                <path
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M3 6.001h18m-18 6h18m-18 6h18"
                ></path>
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Navigation Conditional Rendering */}
        {isMobileMenuOpen && (
          <div className="m-4 lg:hidden flex flex-col backdrop-blur-sm  bg-neutral-800/20 text-center rounded-2xl items-center">
            <a
              href="#"
              className="text-white hover:text-purple-400 transition-all font-medium py-2"
              onClick={() => {
                setIsMobileMenuOpen(false);
              }}
            >
              Home
            </a>
            <a
              href="#trending"
              className="text-white hover:text-purple-400 transition-all font-medium py-2"
              onClick={() => {
                setIsMobileMenuOpen(false);
              }}
            >
              Trending
            </a>
            <a
              href="#popular"
              className="text-white hover:text-purple-400 transition-all font-medium py-2"
              onClick={() => {
                setIsMobileMenuOpen(false);
              }}
            >
              Popular
            </a>
            <a
              href="#top-rated"
              className="text-white hover:text-purple-400 transition-all font-medium py-2"
              onClick={() => {
                setIsMobileMenuOpen(false);
              }}
            >
              Top Rated
            </a>
            <a
              href="#footer"
              className="text-white hover:text-purple-400 transition-all font-medium py-2"
              onClick={() => {
                setIsMobileMenuOpen(false);
              }}
            >
              Contact
            </a>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
