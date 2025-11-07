import { useContext } from "react";
import { MoviesContext } from "./MoviesContext";

export function useMovies() {
  return useContext(MoviesContext);
}
