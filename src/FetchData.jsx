
import React, {
  useState,
  useEffect,
  useCallback,
  useMemo,
  useRef
} from "react";

function FetchData() {
  const [isLoading, setIsLoading] = useState(false);
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState("");

  // Form state
  const [newMovie, setNewMovie] = useState({
    title: "",
    opening_crawl: "",
    release_date: ""
  });

  const retryTimeoutRef = useRef(null);
  const cancelRetryRef = useRef(false);
  const controllerRef = useRef(null);

  // Fetch movies and retry if API fails
  const fetchMovies = useCallback(function () {
    cancelRetryRef.current = false;
    setIsLoading(true);
    setError("");

    async function getMovies() {
      if (cancelRetryRef.current) {
        return;
      }

      controllerRef.current = new AbortController();

      try {
        const response = await fetch(
          "https://swapi.info/api/films",
          { signal: controllerRef.current.signal }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch movies");
        }

        const data = await response.json();

        if (cancelRetryRef.current) {
          return;
        }

        setMovies(data);
        setError("");
        setIsLoading(false);

      } catch (error) {
        if (cancelRetryRef.current) {
          return;
        }

        setError("Something went wrong....Retrying");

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

    if (controllerRef.current) {
      controllerRef.current.abort();
    }

    setIsLoading(false);
    setError("Retry cancelled.");
  }, []);

  // Automatically fetch movies when page loads
  useEffect(function () {
    fetchMovies();

    return function () {
      cancelRetryRef.current = true;
      clearTimeout(retryTimeoutRef.current);

      if (controllerRef.current) {
        controllerRef.current.abort();
      }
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

  // Add new movie
  const handleSubmit = useCallback(function (event) {
    event.preventDefault();

    const NewMovieObj = {
      title: newMovie.title,
      opening_crawl: newMovie.opening_crawl,
      release_date: newMovie.release_date
    };

    console.log(NewMovieObj);

    setNewMovie({
      title: "",
      opening_crawl: "",
      release_date: ""
    });
  }, [newMovie]);

  // Memoize movie list
  const movieElements = useMemo(function () {
    return movies.map(function (movie, index) {
      return (
        <div className="card p-3 mb-2" key={movie.episode_id || index}>
          <h5>{movie.title}</h5>
          <p>Release Date: {movie.release_date}</p>
        </div>
      );
    });
  }, [movies]);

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

          <button type="submit" className="btn btn-success">
            Add Movie
          </button>

        </form>
      </div>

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
