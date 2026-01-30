import React, { useState } from "react";

const AddMovie = ({ onAdd }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [rating, setRating] = useState(1);
  const [posterURL, setPosterURL] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
 
    // Crear un nuevo objeto de película
    
    const newMovie = {
      id: Date.now(),
      title,
      description,
      rating: Number(rating),
      posterURL,
    };

    // App.js
    onAdd(newMovie);

 // limpiar los campos del formulario después de agregar la película
    setTitle("");
    setDescription("");
    setRating(1);
    setPosterURL("");
  };

  return (
    <form className="add-movie" onSubmit={handleSubmit}>
      <h2>Add Movie</h2>

      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />

      <input
        type="text"
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        required
      />

      <input
        type="number"
        min="1"
        max="5"
        value={rating}
        onChange={(e) => setRating(e.target.value)}
      />

      <input
        type="text"
        placeholder="Poster URL"
        value={posterURL}
        onChange={(e) => setPosterURL(e.target.value)}
        required
      />

      <button type="submit">Add</button>
    </form>
  );
};

export default AddMovie;
        {/* 🎥 Movie List */
        <MovieList
        movies={movies.filter(
          (movie) =>    
            movie.title.toLowerCase().includes(searchTerm.toLowerCase()) &&     
            movie.rating >= ratingFilter
        )}
      />
      }