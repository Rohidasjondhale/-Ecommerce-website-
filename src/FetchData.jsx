import React, { useState } from "react";

function FetchData() {
  const [isLoading, setIsLoading] = useState(false);
  const [movies, setMovies] = useState([]);

  async function fetchMovies() {
    setIsLoading(true);

    try {
      const response = await fetch(
        "https://swapi.info/api/films"
      );

      if (!response.ok) {
        throw new Error("Failed to fetch data");
      }

      const data = await response.json();

      setMovies(data);
    } catch (error) {
      console.log("Error:", error);
    } finally {
      setIsLoading(false);
    }
  }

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
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p>Loading data...</p>
        </div>
      )}

      {!isLoading && movies.length > 0 && (
        <div className="mt-4">
          {movies.map(function (movie, index) {
            return (
              <div key={index} className="card p-3 mb-2">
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