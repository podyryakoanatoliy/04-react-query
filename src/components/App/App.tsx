import { useState } from "react";
import { fetchMovies } from "../../services/movieService";
import type { Movie } from "../../types/movie";
import { toast, Toaster } from "react-hot-toast";
// import './App.css'

import SearchBar from "../SearchBar/SearchBar";
import MovieGrid from "../MovieGrid/MovieGrid";
import MovieModal from "../MovieModal/MovieModal";
import Loader from "../Loader/Loader";
import ErrorMessage from "../ErrorMessage/ErrorMessage";

function App() {
  const [movies, setMovie] = useState<Movie[]>([]);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);

  // const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isError, setIsError] = useState<boolean>(false);
  const handleSubmit = async (query: string) => {
    // e.preventDefault();

    setIsLoading(true);
    setIsError(false);
    setMovie([]);

    try {
      const data = await fetchMovies(query);
      if (data.length === 0) {
        toast.error("No movies found for your request.");
      }

      setMovie(data);
      console.log(data);
    } catch {
      setIsError(true);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClick = (movie: Movie) => {
    console.log(movie);
    setSelectedMovie(movie);
    // setIsModalOpen(true);
  };
  // const closeModal = () => setIsModalOpen(false);

  return (
    <>
      <SearchBar onSubmit={handleSubmit} />
      {isLoading && <Loader />}
      {isError && <ErrorMessage />}
      <MovieGrid movies={movies} onSelect={handleClick} />
      {selectedMovie && (
        <MovieModal movie={selectedMovie} onClose={()=>setSelectedMovie(null)} />
      )}
      <Toaster position="top-center" />
    </>
  );
}

export default App;
