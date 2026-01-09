import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";

export default function RecipeDetails() {
  const { id } = useParams();
  const [reviews, setReviews] = useState([]);
  const [rating, setRating] = useState("");
  const [comment, setComment] = useState("");

  const user = JSON.parse(localStorage.getItem("user"));

  // ✅ Load reviews on page load (inside effect)
  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const res = await api.get(`/reviews/${id}`);
        setReviews(res.data);
      } catch (error) {
        console.error("Failed to load reviews",error);
      }
    };

    fetchReviews();
  }, [id]);

  // ✅ Submit review
  const submitReview = async () => {
    await api.post("/reviews", {
      recipeId: id,
      userName: user?.name,
      rating,
      comment,
    });

    setRating("");
    setComment("");

    // Reload reviews after submit
    const res = await api.get(`/reviews/${id}`);
    setReviews(res.data);
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Reviews</h2>

      {/* ADD REVIEW */}
      <div className="mb-6">
        <input
          type="number"
          min="1"
          max="5"
          placeholder="Rating (1-5)"
          className="border p-2 mr-2"
          value={rating}
          onChange={(e) => setRating(e.target.value)}
        />

        <input
          placeholder="Comment"
          className="border p-2 mr-2"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        />

        <button
          onClick={submitReview}
          className="bg-emerald-600 text-white px-4 py-2"
        >
          Submit
        </button>
      </div>

      {/* SHOW REVIEWS */}
      {reviews.length === 0 && <p>No reviews yet</p>}

      {reviews.map((r, i) => (
        <div key={i} className="border p-3 mb-3 rounded">
          <p className="font-semibold">{r.userName}</p>
          <p>⭐ {r.rating}</p>
          <p>{r.comment}</p>
        </div>
      ))}
    </div>
  );
}
