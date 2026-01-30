import React, { useState } from "react";
import MovieList from "./MovieList";  // small M
import AddMovie from "./AddMovie";    // small a and M
import moviesData from "./movies";    // movies.jsx
import "./App.css";

const App = () => {
  const [movies, setMovies] = useState(moviesData || []); // movies.jsx 
  const [searchTerm, setSearchTerm] = useState("");
  const [ratingFilter, setRatingFilter] = useState(0);

  const addMovie = (movie) => {
    setMovies([...movies, movie]);
  };

  return (
    <div className="app">
      <h1 className="title">🎬 IslemFlix</h1>

      {/* 🔍 Search */}
      <input
        type="text"
        placeholder="Search movie..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      {/* ⭐ Rating filter */}
      <div className="rating-filter">
        <span>Min rating: </span>
        {[1, 2, 3, 4, 5].map((star) => (
          <span
            key={star}
            style={{
              cursor: "pointer",
              color: star <= ratingFilter ? "gold" : "gray",
              fontSize: "20px",
            }}
            onClick={() => setRatingFilter(star)}
          >
            ★
          </span>
        ))}
        <button onClick={() => setRatingFilter(0)}>Reset</button>
      </div>

      {/* 🎥 Movie list */}
      <MovieList
        movies={movies}
        searchTerm={searchTerm}
        ratingFilter={ratingFilter}
      />

      {/* ➕ Add movie form */}
      <AddMovie onAdd={addMovie} />
    </div>
  );
};

export default App;
        {/* 🎥 Movie List */  
        <MovieList
        movies={movies.filter(
          (movie) =>
            movie.title.toLowerCase().includes(searchTerm.toLowerCase()) &&     
            movie.rating >= ratingFilter
        )}
      />
      }
      
