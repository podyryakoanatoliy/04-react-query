import axios from "axios";
import type { Movie } from "../types/movie";
const myKey = import.meta.env.VITE_TOKEN_TMDB;

export interface MovieResponse {
  page: number;
  results: Movie[];
  total_pages: number;
  total_results: number;
}

export async function fetchMovies(
  query: string,
  page: number
): Promise<MovieResponse> {
  const options = {
    method: "GET",
    url: `https://api.themoviedb.org/3/search/movie?query=${query}&page=${page}`,
    headers: {
      accept: "application/json",
      Authorization: `Bearer ${myKey}`,
    },
  };

  const response = await axios.request<MovieResponse>(options);
  // console.log(response.data.results);
  console.log(response);
  return response.data;
}
