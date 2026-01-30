import React from "react";
import MovieCard from "./MovieCard";

const MovieList = ({ movies, searchTerm, ratingFilter }) => {
  const filteredMovies = movies.filter(
    (movie) =>
      movie.title.toLowerCase().includes(searchTerm.toLowerCase()) &&
      movie.rating >= ratingFilter
  );

  return (
    <div className="movie-list">
      {filteredMovies.length > 0 ? (
        filteredMovies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))
      ) : (
        <p>No movies found 🎬</p>
      )}
    </div>
  );
};

export default MovieList;
        {/* 🎥 Movie List */
        <MovieList
        movies={movies.filter(
          (movie) =>
            movie.title.toLowerCase().includes(searchTerm.toLowerCase()) &&     
            movie.rating >= ratingFilter
        )}
      />
      }