import { useEffect, useState } from "react";
import { MoviesContext } from "./MoviesContext";
import {
  getGenres,
  getPopularMovies,
  getTopRatedMovies,
  getTrendingMovies,
} from "../services/api";

export const MoviesContextProvider = ({ children }) => {
  const [trendingMovies, setTrendingMovies] = useState([]);
  const [popularMovies, setPopularMovies] = useState([]);
  const [topRatedMovies, setTopRatedMovies] = useState([]);
  const [genres, setGenres] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedMovieId, setSelectedMovieId] = useState(null);

  useEffect(() => {
    const fetchMovieData = async () => {
      setError(null);
      try {
        setLoading(true);
        const [trending, popular, topRated, genreList] = await Promise.all([
          getTrendingMovies(),
          getPopularMovies(),
          getTopRatedMovies(),
          getGenres(),
        ]);

        setTrendingMovies(trending);
        setPopularMovies(popular);
        setTopRatedMovies(topRated);
        setGenres(genreList);
      } catch (err) {
        console.log("Error fetching movie data:", err);
        setError("Failed to load movie data. Please try again");
      } finally {
        setLoading(false);
      }
    };
    fetchMovieData();
  }, []);

  const openMovieDetails = (movieId) => {
    setSelectedMovieId(movieId);
    document.body.style.overflow = "hidden";
  };
  const closeMovieDetails = () => {
    setSelectedMovieId(null);
    document.body.style.overflow = "";
  };

  return (
    <MoviesContext.Provider
      value={{
        trendingMovies,
        popularMovies,
        topRatedMovies,
        genres,
        loading,
        error,
        selectedMovieId,
        openMovieDetails,
        closeMovieDetails,
      }}
    >
      {children}
    </MoviesContext.Provider>
  );
};
