import axios from "axios";

const apiKey = import.meta.env.VITE_APIKEY
const baseUrl = import.meta.env.VITE_BASEURL
const baseImgUrl = import.meta.env.VITE_BASEIMGURL

export const getPopularMovies = async () => {
    const movies = await axios.get(`${baseUrl}/movie/popular?api_key=${apiKey}&page=1`)
    return movies.data.results
}

export const getTrendingMovies = async () => {
    const movies = await axios.get(`${baseUrl}/trending/movie/week?api_key=${apiKey}&page=1`)
    return movies.data.results
}

export const getTopRatedMovies = async () => {
    const movies = await axios.get(`${baseUrl}/movie/top_rated?api_key=${apiKey}&page=1`)
    return movies.data.results
}

export const getMoviesByGenre = async (genreId) => {
    const movies = await axios.get(`${baseUrl}/discover/movie?api_key=${apiKey}&with_genres=${genreId}&page=1`)
    return movies.data.results
}

export const getGenres = async () => {
    const movies = await axios.get(`${baseUrl}/genre/movie/list?api_key=${apiKey}`)
    return movies.data.genres
}

export const getMovieDetails = async (movieId) => {
    const movies = await axios.get(`${baseUrl}/movie/${movieId}?api_key=${apiKey}`)
    return movies.data
}

export const searchMovies= async (query) => {
    const movies = await axios.get(`${baseUrl}/search/movie?api_key=${apiKey}&query=${query}&page=1`)
    return movies.data.results
}

export const getImageUrl = (path, size = "original") => {
    if (!path)
        return "https://placehold.co/400x600?text=No+Image+Available";
    return `${baseImgUrl}/${size}/${path}`
}