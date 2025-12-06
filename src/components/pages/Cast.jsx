import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const key = "d8b676a4be0c386240f9b4b05cdfd063";

export const Cast = () => {
  const { id } = useParams();
  const [cast, setCast] = useState([]);

  useEffect(() => {
    fetch(`https://api.themoviedb.org/3/movie/${id}/credits?api_key=${key}`)
      .then((res) => res.json())
      .then((data) => setCast(data.cast || []))
      .catch((err) => console.error(err));
  }, [id]);

  if (cast.length === 0) return <p>No cast info...</p>;

  return (
    <ul className="cast-list">
      {cast.map((actor) => (
        <li key={actor.id}>
          <img
            src={
              actor.profile_path
                ? `https://image.tmdb.org/t/p/w200${actor.profile_path}`
                : "https://via.placeholder.com/200x300?text=No+photo"
            }
            alt={actor.name}
          />
          <p>{actor.name}</p>
          <p>{actor.character}</p>
        </li>
      ))}
    </ul>
  );
};
