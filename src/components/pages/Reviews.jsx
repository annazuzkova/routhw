import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const key = "d8b676a4be0c386240f9b4b05cdfd063";

export const Reviews = () => {
  const { id } = useParams();
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    fetch(`https://api.themoviedb.org/3/movie/${id}/reviews?api_key=${key}`)
      .then((res) => res.json())
      .then((data) => setReviews(data.results || []))
      .catch((err) => console.error(err));
  }, [id]);

  if (reviews.length === 0) return <p>No reviews...</p>;

  return (
    <ul className="reviews-list">
      {reviews.map((review) => (
        <li key={review.id}>
          <p>Author:{review.author}</p>
          <p>{review.content}</p>
        </li>
      ))}
    </ul>
  );
};
