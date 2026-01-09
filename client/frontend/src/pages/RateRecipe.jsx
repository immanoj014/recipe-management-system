import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import api from "../services/api";

export default function RateRecipe() {
  const { recipeId } = useParams();
  const navigate = useNavigate();

  const [recipe, setRecipe] = useState(null);
  const [rating, setRating] = useState("");
  const [comment, setComment] = useState("");
  const [reviews, setReviews] = useState([]);

  const user = JSON.parse(localStorage.getItem("user"));

  // 🔐 Force login
  useEffect(() => {
    if (!user) {
      navigate("/login");
    }
  }, [user, navigate]);

  // ✅ Load recipe details (for UI clarity)
  useEffect(() => {
    const loadRecipe = async () => {
      try {
        const res = await api.get(`/recipes/${recipeId}`);
        setRecipe(res.data);
      } catch (error) {
        console.error("Failed to load recipe",error);
      }
    };

    loadRecipe();
  }, [recipeId]);

  // ✅ Load reviews (always use STRING recipeId)
  useEffect(() => {
    const loadReviews = async () => {
      const res = await api.get(`/reviews/${String(recipeId)}`);
      setReviews(res.data);
    };

    loadReviews();
  }, [recipeId]);

  // ✅ Submit review
  const submitReview = async () => {
    await api.post("/reviews", {
      recipeId: String(recipeId),
      userName: user.name,
      rating,
      comment,
    });

    setRating("");
    setComment("");

    const res = await api.get(`/reviews/${String(recipeId)}`);
    setReviews(res.data);
  };

  return (
    <div className="max-w-3xl mx-auto p-6">

      {/* RECIPE INFO */}
      {recipe && (
        <div className="bg-white p-6 rounded-xl shadow mb-8 flex gap-6 items-center">
          <img
            src={recipe.image}
            alt={recipe.title}
            className="w-32 h-32 object-cover rounded-lg"
          />
          <div>
            <h2 className="text-2xl font-bold">{recipe.title}</h2>
            <p className="text-slate-500 text-sm mt-1">
              ⏱ {recipe.readyInMinutes} mins
            </p>
          </div>
        </div>
      )}

      {/* REVIEW FORM */}
      <div className="bg-white p-6 rounded-xl shadow mb-8">
        <h3 className="text-xl font-semibold mb-4">
          Add Your Review
        </h3>

        <input
          type="number"
          min="1"
          max="5"
          placeholder="Rating (1–5)"
          value={rating}
          onChange={(e) => setRating(e.target.value)}
          className="w-full border p-2 mb-4"
        />

        <textarea
          placeholder="Write your review..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          className="w-full border p-2 mb-4"
        />

        <button
          onClick={submitReview}
          className="bg-emerald-600 text-white px-6 py-2 rounded hover:bg-emerald-700"
        >
          Submit Review
        </button>
      </div>

      {/* EXISTING REVIEWS */}
      <h3 className="text-xl font-semibold mb-4">
        User Reviews
      </h3>

      {reviews.length === 0 && (
        <p className="text-slate-500">No reviews yet</p>
      )}

      {reviews.map((r, i) => (
        <div
          key={i}
          className="bg-white border p-4 mb-3 rounded shadow-sm"
        >
          <p className="font-semibold">{r.userName}</p>
          <p>⭐ {r.rating}</p>
          <p className="text-slate-600">{r.comment}</p>
        </div>
      ))}
    </div>
  );
}
