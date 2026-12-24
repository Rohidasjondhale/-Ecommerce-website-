
import React, {
  useState,
  useEffect,
  useCallback,
  useMemo,
  useRef
} from "react";

import supabase from "./supabase";

function FetchData() {
  const [isLoading, setIsLoading] = useState(false);
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isAdding, setIsAdding] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  // Form state
  const [newMovie, setNewMovie] = useState({
    title: "",
    opening_crawl: "",
    release_date: ""
  });

  const retryTimeoutRef = useRef(null);
  const cancelRetryRef = useRef(false);

  // Fetch movies from Supabase
  const fetchMovies = useCallback(function () {
    cancelRetryRef.current = false;
    setIsLoading(true);
    setError("");
    setSuccess("");

    async function getMovies() {
      if (cancelRetryRef.current) {
        return;
      }

      try {
        const { data, error } = await supabase
          .from("movies")
          .select("*")
          .order("created_at", { ascending: false });

        if (error) {
          throw error;
        }

        if (cancelRetryRef.current) {
          return;
        }

        setMovies(data || []);
        setError("");
        setIsLoading(false);

      } catch (error) {
        if (cancelRetryRef.current) {
          return;
        }

        setError("Something went wrong. Retrying in 5 seconds...");

        retryTimeoutRef.current = setTimeout(function () {
          getMovies();
        }, 5000);
      }
    }

    getMovies();
  }, []);

  // Cancel retry
  const cancelRetry = useCallback(function () {
    cancelRetryRef.current = true;

    clearTimeout(retryTimeoutRef.current);

    setIsLoading(false);
    setError("Retry cancelled.");
  }, []);

  // Fetch movies automatically when page loads
  useEffect(function () {
    fetchMovies();

    return function () {
      cancelRetryRef.current = true;
      clearTimeout(retryTimeoutRef.current);
    };
  }, [fetchMovies]);

  // Handle form input changes
  const handleInputChange = useCallback(function (event) {
    const name = event.target.name;
    const value = event.target.value;

    setNewMovie(function (previousMovie) {
      return {
        ...previousMovie,
        [name]: value
      };
    });
  }, []);

  // Add movie to Supabase
  const handleSubmit = useCallback(async function (event) {
    event.preventDefault();

    setIsAdding(true);
    setError("");
    setSuccess("");

    const newMovieObj = {
      title: newMovie.title,
      opening_crawl: newMovie.opening_crawl,
      release_date: newMovie.release_date
    };

    try {
      const { error } = await supabase
        .from("movies")
        .insert([newMovieObj]);

      if (error) {
        throw error;
      }

      setNewMovie({
        title: "",
        opening_crawl: "",
        release_date: ""
      });

      setSuccess("Movie added successfully!");

      fetchMovies();

    } catch (error) {
      setError("Unable to add movie: " + error.message);
    }

    setIsAdding(false);
  }, [newMovie, fetchMovies]);

  // Delete movie from Supabase
  const handleDelete = useCallback(async function (movieId) {
    setDeletingId(movieId);
    setError("");
    setSuccess("");

    try {
      const { error } = await supabase
        .from("movies")
        .delete()
        .eq("id", movieId);

      if (error) {
        throw error;
      }

      setMovies(function (previousMovies) {
        return previousMovies.filter(function (movie) {
          return movie.id !== movieId;
        });
      });

      setSuccess("Movie deleted successfully!");

    } catch (error) {
      setError("Unable to delete movie: " + error.message);
    }

    setDeletingId(null);
  }, []);

  // Memoize movie list
  const movieElements = useMemo(function () {
    return movies.map(function (movie) {
      return (
        <div className="card p-3 mb-3" key={movie.id}>
          <h5>{movie.title}</h5>

          <p>{movie.opening_crawl}</p>

          <p>
            Release Date: {movie.release_date}
          </p>

          <button
            className="btn btn-danger"
            onClick={function () {
              handleDelete(movie.id);
            }}
            disabled={deletingId === movie.id}
          >
            {deletingId === movie.id ? "Deleting..." : "Delete Movie"}
          </button>
        </div>
      );
    });
  }, [movies, handleDelete, deletingId]);

  return (
    <div className="container mt-4 text-center">

      <h2>Movies List</h2>

      {/* Add Movie Form */}
      <div className="card p-4 mt-4 mb-4">
        <h3>Add New Movie</h3>

        <form onSubmit={handleSubmit}>

          <div className="mb-3">
            <input
              type="text"
              className="form-control"
              placeholder="Movie Title"
              name="title"
              value={newMovie.title}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="mb-3">
            <textarea
              className="form-control"
              placeholder="Opening Crawl"
              name="opening_crawl"
              value={newMovie.opening_crawl}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="mb-3">
            <input
              type="date"
              className="form-control"
              name="release_date"
              value={newMovie.release_date}
              onChange={handleInputChange}
              required
            />
          </div>

          <button
            type="submit"
            className="btn btn-success"
            disabled={isAdding}
          >
            {isAdding ? "Adding Movie..." : "Add Movie"}
          </button>

        </form>
      </div>

      {/* Success Message */}
      {success && (
        <p className="text-success mt-3">{success}</p>
      )}

      {/* Loading */}
      {isLoading && (
        <div className="mt-4">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>

          <p>{error || "Loading movies..."}</p>

          <button
            className="btn btn-danger"
            onClick={cancelRetry}
          >
            Cancel Retry
          </button>
        </div>
      )}

      {/* Error */}
      {!isLoading && error && (
        <p className="text-danger mt-3">{error}</p>
      )}

      {/* Movie List */}
      {!isLoading && movies.length > 0 && (
        <div className="mt-4">
          {movieElements}
        </div>
      )}

      {/* No Movies */}
      {!isLoading && movies.length === 0 && !error && (
        <p className="mt-4">No movies found. Add your first movie!</p>
      )}

      {/* Fetch Again Button */}
      {!isLoading && (
        <button
          className="btn btn-primary mt-3"
          onClick={fetchMovies}
        >
          Fetch Movies Again
        </button>
      )}

    </div>
  );
}

export default FetchData;
