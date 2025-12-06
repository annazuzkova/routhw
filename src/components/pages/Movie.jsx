import { useEffect, useState } from "react";
import { useParams, NavLink, Outlet } from "react-router-dom";

const key = "d8b676a4be0c386240f9b4b05cdfd063";

export const Movie = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    fetch(`https://api.themoviedb.org/3/movie/${id}?api_key=${key}`)
      .then((res) => res.json())
      .then((data) => setMovie(data))
      .catch((err) => console.error(err));
  }, [id]);

  if (!movie) return <p>Loading...</p>;
  return (
    <div className="movie-container">
      <div className="movie-top">
        <img
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt={movie.title}
        />
        <div>
          <h2>{movie.title}</h2>
          <p>
            User score: <span>{movie.vote_average}</span>
          </p>

          <h3>Overview</h3>
          <p>{movie.overview}</p>

          <h3>Genres</h3>
          <p>
            {movie.genres
              ? movie.genres.map((g) => g.name).join(", ")
              : "No genres"}
          </p>
        </div>
      </div>

      <div className="movie-info">
        <h3>Information</h3>
        <NavLink
          to="reviews"
          className={({ isActive }) => (isActive ? "active-link" : "")}
        >
          Reviews
        </NavLink>
        <NavLink
          to="cast"
          className={({ isActive }) => (isActive ? "active-link" : "")}
        >
          Cast
        </NavLink>
        <Outlet />
      </div>
    </div>
  );
};
