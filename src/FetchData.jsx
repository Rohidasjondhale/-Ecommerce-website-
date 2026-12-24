import React, { useEffect } from "react";

function FetchData() {
  async function fetchMovies() {
    try {
      const response = await fetch("https://swapi.info/api/films");
      const data = await response.json();

      console.log(data);
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(function () {
    fetchMovies();
  }, []);

  return <h2>Check the browser console for movie data.</h2>;
}

export default FetchData;