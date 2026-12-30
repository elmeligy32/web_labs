import React, { useState } from "react";
function StarPicker({ value, onChange }) {
  return (
    <div>
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          type="button"
          key={n}
          aria-label={n + " stars"}
          className={n <= value ? "on" : "off"}
          onClick={() => onChange(n === value ? 0 : n)}
        >
          ⭐
        </button>
      ))}
    </div>
  );
}
function MovieCard({ movie, onRemove }) {
  return (
    <article>
      <button className="remove" onClick={() => onRemove(movie.id)}>
        Remove
      </button>
      <strong>{movie.title}</strong>
      <div>
        {movie.rating
          ? "⭐".repeat(movie.rating) + " (" + movie.rating + "/5)"
          : "No rating"}
      </div>
      {movie.review && <em>“{movie.review}”</em>}
    </article>
  );
}
function MovieForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [review, setReview] = useState("");
  const [rating, setRating] = useState(0);
  function submit(e) {
    e.preventDefault();
    if (!title.trim()) return;
    onAdd({
      id: Date.now(),
      title: title.trim(),
      review: review.trim(),
      rating,
    });
    setTitle("");
    setReview("");
    setRating(0);
  }
  return (
    <form onSubmit={submit}>
      <label>
        Movie title
        <input
          placeholder="e.g. Inception"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </label>
      <label>
        Your review
        <textarea
          placeholder="What did you think?"
          value={review}
          onChange={(e) => setReview(e.target.value)}
        />
      </label>
      Rating
      <StarPicker value={rating} onChange={setRating} />
      <button disabled={!title.trim()}>Add movie</button>
    </form>
  );
}
export default function App() {
  const [movies, setMovies] = useState([
    {
      id: 1,
      title: "The Matrix",
      review: "Mind-bending and still great.",
      rating: 5,
    },
    {
      id: 2,
      title: "Cars 2",
      review: "Not the best one in the series.",
      rating: 2,
    },
  ]);
  const rated = movies.filter((m) => m.rating);
  const avg = rated.length
    ? (rated.reduce((sum, m) => sum + m.rating, 0) / rated.length).toFixed(1)
    : null;
  return (
    <main>
      <h1>🎬 Movie Watch List</h1>
      <p>Save the movies you’ve watched, with a review and a star rating.</p>
      <MovieForm onAdd={(m) => setMovies([m, ...movies])} />
      <section>
        {movies.length} movie{movies.length !== 1 ? "s" : ""}
        {avg && <span>Average: {avg} ⭐</span>}
      </section>
      {movies.length ? (
        movies.map((m) => (
          <MovieCard
            key={m.id}
            movie={m}
            onRemove={(id) =>
              setMovies(movies.filter((item) => item.id !== id))
            }
          />
        ))
      ) : (
        <p>Your list is empty. Add your first movie above!</p>
      )}
    </main>
  );
}
