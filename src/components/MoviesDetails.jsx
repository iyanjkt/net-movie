import React, { useEffect, useState } from "react";
import { getImageUrl, getMovieDetails } from "../services/api";

const MoviesDetails = ({ movieId, onClose }) => {
  const [movie, setMovie] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setIsError] = useState(null);

  useEffect(() => {
    async function movieDetails() {
      setIsError(null);
      try {
        setIsLoading(true);
        const movieData = await getMovieDetails(movieId);
        setMovie(movieData);
      } catch (err) {
        console.error("Failed to load movie details, please try again", err);
        setIsError("Failed to load movie details. Please try again");
      } finally {
        setIsLoading(false);
      }
    }
    if (movieId) {
      movieDetails();
    }
  }, [movieId]);

  if (!movieId) return null;

  const formatRunTime = (minutes) => {
    if (!minutes) return "N/A";
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;
    return `${hours}h ${remainingMinutes}m`;
  };

  const formatRating = (rating) => {
    return (Math.round(rating * 10) / 10).toFixed(1);
  };

  const formatRevenue = (revenue) => {
    if (!revenue) return "N/A";
    return new Intl.NumberFormat("en-Us", {
      style: "currency",
      currency: "USD",
      notation: "compact",
      maximumFractionDigits: 1,
    }).format(revenue);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-900/90 backdrop-blur-sm overflow-auto">
      <div className="w-full max-w-5xl bg-neutral-800 rounded-lg shadow-xl max-h-[900vh] overflow-y-auto mt-18">
        <button
          className="absolute top-6 right-6 z-10 p-2 rounded-full bg-neutral-700/80 text-white hover:bg-neutral-600/80 transition-all cursor-pointer"
          onClick={onClose}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
          >
            <path
              fill="currentColor"
              d="m12 13.4l-4.9 4.9q-.275.275-.7.275t-.7-.275t-.275-.7t.275-.7l4.9-4.9l-4.9-4.9q-.275-.275-.275-.7t.275-.7t.7-.275t.7.275l4.9 4.9l4.9-4.9q.275-.275.7-.275t.7.275t.275.7t-.275.7L13.4 12l4.9 4.9q.275.275.275.7t-.275.7t-.7.275t-.7-.275z"
            />
          </svg>
        </button>
        {/* Conditional Rendering */}

        {isLoading ? (
          <div className="flex flex-col items-center justify-center h-96 space-y-4">
            <div className="">
              <div className="animate-pulse">
                <div className="w-16 h-16 border border-purple-500 border-t-transparent rounded-full animate-spin"></div>
              </div>
            </div>
            <p>Loading Details....</p>
          </div>
        ) : error ? (
          <div className=" flex items-center justify-center h-96 px-2">
            <div className="flex flex-col items-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="64"
                height="64"
                viewBox="0 0 24 24"
              >
                <g fill="none">
                  <path d="m12.593 23.258l-.011.002l-.071.035l-.02.004l-.014-.004l-.071-.035q-.016-.005-.024.005l-.004.01l-.017.428l.005.02l.01.013l.104.074l.015.004l.012-.004l.104-.074l.012-.016l.004-.017l-.017-.427q-.004-.016-.017-.018m.265-.113l-.013.002l-.185.093l-.01.01l-.003.011l.018.43l.005.012l.008.007l.201.093q.019.005.029-.008l.004-.014l-.034-.614q-.005-.018-.02-.022m-.715.002a.02.02 0 0 0-.027.006l-.006.014l-.034.614q.001.018.017.024l.015-.002l.201-.093l.01-.008l.004-.011l.017-.43l-.003-.012l-.01-.01z" />
                  <path
                    fill="red"
                    d="m13.299 3.148l8.634 14.954a1.5 1.5 0 0 1-1.299 2.25H3.366a1.5 1.5 0 0 1-1.299-2.25l8.634-14.954c.577-1 2.02-1 2.598 0M12 4.898L4.232 18.352h15.536zM12 15a1 1 0 1 1 0 2a1 1 0 0 1 0-2m0-7a1 1 0 0 1 1 1v4a1 1 0 1 1-2 0V9a1 1 0 0 1 1-1"
                  />
                </g>
              </svg>
              <h2 className="text-xl font-bold mt-4 text-center">
                Failed to Load Movies Details
              </h2>
              <p className="mt-2 text-neutral-400">{error}</p>
              <button className="mt-6 bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-md">
                Close
              </button>
            </div>
          </div>
        ) : movie ? (
          <div>
            {/* Backdrop Header */}
            <div className="relative h-300 md:h-96 w-full">
              {movie.backdrop_path ? (
                <img
                  src={getImageUrl(movie.backdrop_path)}
                  alt={movie.title}
                  className=" w-full h-full md:object-center object-cover object-right"
                />
              ) : (
                <div className="w-full h-full bg-neutral-700"></div>
              )}

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-800 via-neutral-800/70 to-transparent"></div>
            </div>

            {/* Movie Detail */}
            <div className="p-6 md:p-8">
              <div className="md:flex-row flex flex-col gap-8 -mt-100 x- md:-mt-90 relative">
                <div className="flex justify-center h-fit">
                  <div className="rounded-lg overflow-hidden shadow-lg border border-neutral-700">
                    {movie.poster_path ? (
                      <img
                        src={getImageUrl(movie.poster_path, "w400")}
                        alt={movie.title}
                        className="md:w-full w-72 h-fit"
                      />
                    ) : (
                      <div className="w-full aspect-[2/3] bg-neutral-700 flex items-center justify-center">
                        No Poster Available
                      </div>
                    )}
                  </div>
                </div>

                {/* Movies Info */}
                <div className="flex-1">
                  <h1 className="text-3xl md:text-4xl font-bold text-white">
                    {movie.title}
                    {/* Conditional Rendering */}
                    {movie.release_date && (
                      <span className="text-neutral-400 font-normal ml-2">
                        {`(${movie.release_date.substring(0, 4)})`}
                      </span>
                    )}
                  </h1>
                  {/* Rating and Other meta */}
                  <div className="flex flex-wrap gap-x-4 gap-y-2 mt-3 text-sm items-center">
                    {/* Conditional Rendering */}
                    {movie.vote_average > 0 && (
                      <div className="flex items-center">
                        {/* svg */}
                        <span className="font-medium flex gap-1">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="16"
                            height="20"
                            viewBox="0 0 24 24"
                            className=""
                          >
                            <path
                              fill="gold"
                              d="m5.825 21l1.625-7.025L2 9.25l7.2-.625L12 2l2.8 6.625l7.2.625l-5.45 4.725L18.175 21L12 17.275z"
                            />
                          </svg>
                          <p>{formatRating(movie.vote_average)}</p>
                        </span>
                      </div>
                    )}

                    {movie.runtime > 0 && (
                      <span className="text-neutral-300">
                        {formatRunTime(movie.runtime)}
                      </span>
                    )}
                    {movie.release_date && (
                      <span className="text-neutral-300">
                        {movie.release_date}
                      </span>
                    )}
                    {movie.adult && (
                      <span className="bg-red-500/80 text-white text-xs px-2 py-0.5 rounded">
                        {movie.adult}
                      </span>
                    )}
                  </div>
                  {/* Genres */}
                  {movie.genres && movie.genres.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {movie.genres.map((genre) => {
                        return (
                          <span
                            key={genre.id}
                            className="bg-neutral-700 text-neutral-300 px-3 py-1 rounded-full text-xs"
                          >
                            {genre.name}
                          </span>
                        );
                      })}
                    </div>
                  )}
                  {/* Tagline */}
                  {movie.tagline && (
                    <p className="mt-4 text-neutral-400 italic">
                      {movie.tagline}
                    </p>
                  )}
                  {/* Overview */}
                  {movie.overview && (
                    <div className="mt-6">
                      <h2 className="text-xl font-semibold text-white mb-2">
                        Overview
                      </h2>
                      <p className="text-neutral-300">
                        {movie.overview || "No overview available."}
                      </p>
                    </div>
                  )}
                  {/* Button */}
                  <div className="mt-8 flex flex-wrap gap-3">
                    <button className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg flex items-center gap-2 transition-colors">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                      >
                        <path
                          fill="currentColor"
                          d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2m-2 14.5v-9l6 4.5z"
                        />
                      </svg>
                      Watch Now
                    </button>
                    <button className="bg-neutral-700 hover:bg-neutral-600 text-white px-6 py-3 rounded-lg flex items-center gap-2 transition-all">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                      >
                        <path
                          fill="currentColor"
                          d="M18 12.998h-5v5a1 1 0 0 1-2 0v-5H6a1 1 0 0 1 0-2h5v-5a1 1 0 0 1 2 0v5h5a1 1 0 0 1 0 2"
                        />
                      </svg>
                      Add to Watchlist
                    </button>
                  </div>
                </div>
              </div>

              {/* Additional Details */}
              <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h2 className="text-xl font-semibold text-white mb-4">
                    Details
                  </h2>
                  <div className="space-y-4">
                    {movie.production_companies &&
                      movie.production_companies.length > 0 && (
                        <div>
                          <h3 className="text-neutral-400 text-sm mb-1">
                            Production Companies
                          </h3>
                          <p className="text-white">
                            {movie.production_companies
                              .map((company) => company.name)
                              .join(", ")}
                          </p>
                        </div>
                      )}

                    {movie.production_countries &&
                      movie.production_countries.length > 0 && (
                        <div>
                          <h3 className="text-neutral-400 text-sm mb-1">
                            Production Countries
                          </h3>
                          <p className="text-white">
                            {movie.production_countries
                              .map((country) => country.name)
                              .join(", ")}
                          </p>
                        </div>
                      )}

                    {movie.spoken_languages &&
                      movie.spoken_languages.length > 0 && (
                        <div>
                          <h3 className="text-neutral-400 text-sm mb-1">
                            Languages
                          </h3>
                          <p className="text-white">
                            {movie.spoken_languages
                              .map((language) => language.name)
                              .join(", ")}
                          </p>
                        </div>
                      )}

                    {movie.budget.length > 0 && (
                      <div>
                        <h3 className="text-neutral-400 text-sm mb-1">
                          Budget
                        </h3>
                        <p className="text-white">
                          {formatRevenue(movie.budget)}
                        </p>
                      </div>
                    )}

                    {movie.revenue.length > 0 && (
                      <div>
                        <h3 className="text-neutral-400 text-sm mb-1">
                          Revenue
                        </h3>
                        <p className="text-white">
                          {formatRevenue(movie.revenue)}
                        </p>
                      </div>
                    )}

                    {movie.status && (
                      <div>
                        <h3 className="text-neutral-400 text-sm mb-1">
                          Status
                        </h3>
                        <p className="text-white">Status</p>
                      </div>
                    )}

                    {movie.original_language && (
                      <div>
                        <h3 className="text-neutral-400 text-sm mb-1">
                          Original Language
                        </h3>
                        <p className="text-white">
                          {movie.original_language.toUpperCase()}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Right Column */}
                <div>
                  <h2 className="text-xl font-semibold text-white mb-4">
                    Rating
                  </h2>
                  {movie.vote_average > 0 ? (
                    <div className="flex items-center">
                      <div className="w-24 h-24 rounded-full border-4 border-purple-500 flex items-center justify-center mr-4">
                        <span className="text-3xl font-bold">
                          {formatRating(movie.vote_average)}
                        </span>
                      </div>
                      <div>
                        <p className="text-neutral-300">
                          From {movie.vote_count} votes
                        </p>
                        <div className="w-full bg-neutral-700 rounded-full h-2.5 mt-2">
                          <div
                            className="bg-purple-600 h-2.5 rounded-full"
                            style={{
                              width: `${(movie.vote_average / 10) * 100}%`,
                            }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <p className="text-neutral-400">No Rating Available</p>
                  )}

                  {/* IMDb and Homage Page Link */}
                  <div className="mt-8 space-x-4 space-y-4">
                    {movie.homepage && (
                      <a
                        href={movie.homepage}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center bg-neutral-700 hover:bg-neutral-600 text-white px-4 py-2 rounded transition-all gap-x-1"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                        >
                          <path
                            fill="currentColor"
                            fillRule="evenodd"
                            d="M5 1a4 4 0 0 0-4 4v14a4 4 0 0 0 4 4h14a4 4 0 0 0 4-4V5a4 4 0 0 0-4-4zM4 14.91V9.09h1.455v5.82zm2.182 0V9.09H8L8.727 12l.728-2.91h1.818v5.82H9.818v-2.546l-.727 2.545h-.727l-.728-2.545v2.545zm5.818 0h2.182c.803 0 1.454-.652 1.454-1.455v-2.91c0-.803-.65-1.454-1.454-1.454H12v5.818Zm1.454-4.728h.364c.201 0 .364.163.364.364v2.909c0 .2-.163.363-.364.363h-.364zm2.91-1.091h1.454v1.783c.243-.177.603-.329 1.091-.329c.873 0 1.091.485 1.091.728v2.909c0 .242-.218.727-1.09.727c-.49 0-.849-.152-1.092-.328v.328h-1.454zm2.181 4.364V12a.364.364 0 0 0-.727 0v1.455a.364.364 0 0 0 .727 0"
                            clipRule="evenodd"
                          />
                        </svg>
                        <span>Official Website</span>
                      </a>
                    )}

                    {movie.imdb_id && (
                      <a
                        href={`https://www.imdb.com/title${movie.imdb_id}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center bg-yellow-700 hover:bg-yellow-600 text-white px-4 py-2 rounded transition-colors gap-x-1"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="20px"
                          height="20px"
                          viewBox="0 0 256 256"
                        >
                          <path
                            fill="currentColor"
                            d="M216 106H86.68l122.85-32.43a6 6 0 0 0 4.26-7.38l-8.16-30a13.94 13.94 0 0 0-17-9.72L36.32 66.67a13.77 13.77 0 0 0-8.48 6.47a13.57 13.57 0 0 0-1.36 10.42L34 111.34V200a14 14 0 0 0 14 14h160a14 14 0 0 0 14-14v-88a6 6 0 0 0-6-6m-90.25-50.52l33 19.07l-42.43 11.2l-33-19.07Zm66-17.41a1.92 1.92 0 0 1 2.34 1.26l6.57 24.18l-25.4 6.69l-33-19.07ZM38.23 79.14a1.85 1.85 0 0 1 1.15-.87L66.86 71l33 19.08l-55.2 14.6l-6.6-24.27a1.63 1.63 0 0 1 .17-1.27M210 200a2 2 0 0 1-2 2H48a2 2 0 0 1-2-2v-82h164Z"
                          />
                        </svg>
                        <span>View on IMDb</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default MoviesDetails;
