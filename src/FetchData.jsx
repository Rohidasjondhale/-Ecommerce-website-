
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

  const retryTimeoutRef = useRef(null);
  const cancelRetryRef = useRef(false);
  const controllerRef = useRef(null);

  // Fetch movies and retry if the API fails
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

  // Automatically fetch movies when the page loads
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

  // Memoize movie list
  const movieElements = useMemo(function () {
    return movies.map(function (movie, index) {
      return (
        <div className="card p-3 mb-2" key={index}>
          <h5>{movie.title}</h5>
          <p>Release Date: {movie.release_date}</p>
        </div>
      );
    });
  }, [movies]);

  return (
    <div className="container mt-4 text-center">
      <h2>Movies List</h2>

      {isLoading && (
        <div className="mt-4">
          <div
            className="spinner-border text-primary"
            role="status"
          >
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

      {!isLoading && error && (
        <p className="text-danger mt-3">{error}</p>
      )}

      {!isLoading && movies.length > 0 && (
        <div className="mt-4">
          {movieElements}
        </div>
      )}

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
