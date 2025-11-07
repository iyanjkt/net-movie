import React, { useState } from "react";
import { useMovies } from "../context/UseMovieContext";
import { useEffect } from "react";
import { getImageUrl, getMoviesByGenre } from "../services/api";

const GenreSection = () => {
  const { genres, loading, openMovieDetails } = useMovies();
  const [selectedGenre, setSelectedGenre] = useState(null);
  const [genreMovies, setGenreMovies] = useState([]);
  const [loadingGenreMovies, setLoadingGenreMovies] = useState([]);

  const formatRating = (rating) => {
    return (Math.round(rating * 10) / 10).toFixed(1);
  };

  useEffect(() => {
    if (!loading && genres.length > 0) {
      setSelectedGenre(genres[0]);
    }
  }, [loading, genres]);

  useEffect(() => {
    const loadingGenreMovies = async () => {
      if (!selectedGenre) return;
      setLoadingGenreMovies(true);
      const movies = await getMoviesByGenre(selectedGenre.id);
      setGenreMovies(movies.slice(0, 8));
      setLoadingGenreMovies(false);
    };
    loadingGenreMovies();
  }, [selectedGenre]);

  if (loading || !selectedGenre) {
    return (
      <section className="py-12 bg-neutral-900">
        <div className="container mx-auto px-4">
          <div className=" h-64 flex items-center justify-center">
            <div className="animate-pulse">
              <div className=" w-12 h-12 border-4 border-purple-500 border-t border-t-transparent rounded-full animate-spin "></div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const handleMovieClick = (moviesId) => {
    openMovieDetails(moviesId);
  };

  return (
    <section id="genres" className="py-12 bg-neutral-900/50">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">
          Browse by Genre
        </h2>

        {/* Genre Tabs */}
        <div className="mb-8 overflow-x-auto pb-2 scrollbar-hide">
          <div className="flex space-x-2 min-w-max ">
            {/* Conditional Rendering */}
            {genres.slice(0, 10).map((gen) => {
              return (
                <button
                  className={`px-4 py-2 rounded-md transition-colors text-sm ${
                    selectedGenre?.id === gen.id
                      ? "bg-purple-600 text-white"
                      : "bg-neutral-800 text-neutral-300 hover:bg-neutral-700"
                  }`}
                  key={gen.id}
                  onClick={() => {
                    setSelectedGenre(gen);
                  }}
                >
                  {gen.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Conditional Rendering */}
        {loadingGenreMovies ? (
          <div className="h-64 flex items-center justify-center">
            <div className="animate-pulse">
              <div className="w-12 h-12 border-4 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {/* Map Method */}
            {genreMovies.map((movie) => {
              return (
                <div
                  className="group cursor-pointer"
                  key={movie.id}
                  onClick={() => handleMovieClick(movie.id)}
                >
                  <div className="relative rounded-lg overflow-hidden bg-neutral-800">
                    <div className="aspect-[2/3]">
                      <img
                        src={getImageUrl(movie.poster_path)}
                        alt={movie.title}
                        className="w-full h-full object-cover transition-all duration-300 group-hover:scale-110 group-hover:opacity-35"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/90 via-neutral-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-end p-4 space-y-3">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-1">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="12"
                              height="12"
                              viewBox="0 0 24 24"
                              className=""
                            >
                              <path
                                fill="gold"
                                d="m5.825 21l1.625-7.025L2 9.25l7.2-.625L12 2l2.8 6.625l7.2.625l-5.45 4.725L18.175 21L12 17.275z"
                              />
                            </svg>
                            <span className="text-neutral-400 text-sm font-medium">
                              {formatRating(movie.vote_average)}
                            </span>
                          </div>
                          <span className="text-neutral-400 text-sm">
                            {movie.release_date?.substring(0, 4) || "N/A"}
                          </span>
                        </div>
                        <button className="w-full bg-purple-600 hover:bg-purple-700 text-white py-2 rounded-md flex items-center justify-center gap-1 transition-all text-sm">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="14"
                            height="14"
                            viewBox="0 0 24 24"
                          >
                            <path
                              fill="currentColor"
                              d="M16 2H8C4.691 2 2 4.691 2 8v13a1 1 0 0 0 1 1h13c3.309 0 6-2.691 6-6V8c0-3.309-2.691-6-6-6m4 14c0 2.206-1.794 4-4 4H4V8c0-2.206 1.794-4 4-4h8c2.206 0 4 1.794 4 4z"
                            />
                            <path
                              fill="currentColor"
                              d="M7 9h10v2H7zm0 4h7v2H7z"
                            />
                          </svg>
                          View Details
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className="mt-3">
                    <h3 className="text-white text-sm font-medium truncate">
                      {movie.title}
                    </h3>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-1">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="12"
                          height="12"
                          viewBox="0 0 24 24"
                          className=""
                        >
                          <path
                            fill="gold"
                            d="m5.825 21l1.625-7.025L2 9.25l7.2-.625L12 2l2.8 6.625l7.2.625l-5.45 4.725L18.175 21L12 17.275z"
                          />
                        </svg>
                        <span className="text-neutral-400 text-xs">
                          {formatRating(movie.vote_average)}
                        </span>
                      </div>
                      <span className="text-neutral-500 text-xs">
                        {movie.release_date?.substring(0, 4) || "N/A"}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default GenreSection;
