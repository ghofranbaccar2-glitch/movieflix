import React from "react";

const MovieCard = ({ movie }) => {
  return (
    <div className="movie-card">
      <img
        src={movie.posterURL}
        alt={movie.title}
        className="movie-poster"
      />

      <h3 className="movie-title">{movie.title}</h3>

      <p className="movie-description">{movie.description}</p>

      <div className="movie-rating">
        {"⭐".repeat(movie.rating)}
      </div>
    </div>
  );
};

export default MovieCard;
        {/* 🎥 Movie List */
        <MovieList
        movies={movies.filter(
          (movie) =>
            movie.title.toLowerCase().includes(searchTerm.toLowerCase()) &&     
            movie.rating >= ratingFilter
        )}
      />
      } 
      