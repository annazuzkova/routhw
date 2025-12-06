import { useState } from "react";
import { Link } from "react-router-dom";

const key = "d8b676a4be0c386240f9b4b05cdfd063";

export const Movies = () => {
  const [input, setInput] = useState("");
  const [movies, setMovies] = useState([]);

  const MoviesForm = (event) => {
    event.preventDefault();

    fetch(
      `https://api.themoviedb.org/3/search/movie?api_key=${key}&query=${input}`
    )
      .then((res) => res.json())
      .then((data) => {
        console.log(data.results);
        setMovies(data.results || []);
      })
      .catch((err) => console.error(err));
  };

  return (
    <>
      <form onSubmit={MoviesForm}>
        <label>Назва фільму</label>
        <input
          type="text"
          onChange={(event) => setInput(event.target.value)}
          value={input}
        />
        <button type="submit">Пошук</button>
      </form>

      <ul>
        {movies.map((movie) => (
          <li key={movie.id}>
            <Link to={`/movie/${movie.id}`}>{movie.title}</Link>
          </li>
        ))}
      </ul>
    </>
  );
};
