
import React, { useState, useRef, useEffect } from "react";

function FetchData() {
  const [isLoading, setIsLoading] = useState(false);
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState("");

  const retryTimeoutRef = useRef(null);
  const cancelRetryRef = useRef(false);
  const controllerRef = useRef(null);

  async function fetchMovies() {
    cancelRetryRef.current = false;
    setIsLoading(true);
    setError("");
    setMovies([]);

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
          throw new Error("Something went wrong");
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
  }

  function cancelRetry() {
    cancelRetryRef.current = true;

    clearTimeout(retryTimeoutRef.current);

    if (controllerRef.current) {
      controllerRef.current.abort();
    }

    setIsLoading(false);
    setError("Retry cancelled.");
  }

  useEffect(function () {
    return function () {
      cancelRetryRef.current = true;
      clearTimeout(retryTimeoutRef.current);

      if (controllerRef.current) {
        controllerRef.current.abort();
      }
    };
  }, []);

  return (
    <div className="container mt-4 text-center">
      <h2>Movies List</h2>

      <button
        className="btn btn-primary mt-3"
        onClick={fetchMovies}
        disabled={isLoading}
      >
        Get Movies
      </button>

      {isLoading && (
        <div className="mt-4">
          <div
            className="spinner-border text-primary"
            role="status"
          >
            <span className="visually-hidden">Loading...</span>
          </div>

          <p>{error || "Loading data..."}</p>

          <button
            className="btn btn-danger mt-2"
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
          {movies.map(function (movie, index) {
            return (
              <div className="card p-3 mb-2" key={index}>
                <h5>{movie.title}</h5>
                <p>Release Date: {movie.release_date}</p>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default FetchData;
