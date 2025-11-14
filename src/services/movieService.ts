import axios from "axios";
import type { Movie } from "../types/movie";
const myKey = import.meta.env.VITE_TOKEN_TMDB;

interface MovieResponse{
    page: number;
  results: Movie[];
  total_pages: number;
  total_results: number;
}

export async function fetchMovies(query: string): Promise<Movie[]> {
  const options = {
    method: "GET",
    url: `https://api.themoviedb.org/3/search/movie?query=${query}`,
    headers: {
      accept: "application/json",
      Authorization: `Bearer ${myKey}`,
    },
  };

  const response = await axios.request<MovieResponse>(options);
  // console.log(response.data.results);
  return response.data.results;
}
