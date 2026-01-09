import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

export default function RecipeList() {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);

  const [cuisine, setCuisine] = useState("");
  const [mealType, setMealType] = useState("");
  const [diet, setDiet] = useState("");
  const [time, setTime] = useState("");

  const navigate = useNavigate();

  const fetchRecipes = async () => {
    try {
      setLoading(true);

      const res = await api.get(
        `/recipes?cuisine=${cuisine}&mealType=${mealType}&diet=${diet}&time=${time}`
      );

      // ✅ HANDLE BOTH RESPONSE TYPES
      const data = Array.isArray(res.data)
        ? res.data
        : res.data.results || [];

      setRecipes(data);
    } catch (error) {
      console.error("Failed to fetch recipes", error);
      setRecipes([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecipes();
  }, [cuisine, mealType, diet, time]);

  return (
    <div className="p-6">
      {/* FILTERS */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-6">
        <input
          placeholder="Cuisine"
          className="border p-2"
          onChange={(e) => setCuisine(e.target.value)}
        />

        <select
          className="border p-2"
          onChange={(e) => setMealType(e.target.value)}
        >
          <option value="">Meal Type</option>
          <option value="breakfast">Breakfast</option>
          <option value="lunch">Lunch</option>
          <option value="dinner">Dinner</option>
        </select>

        <select
          className="border p-2"
          onChange={(e) => setDiet(e.target.value)}
        >
          <option value="">Diet</option>
          <option value="vegetarian">Vegetarian</option>
          <option value="vegan">Vegan</option>
        </select>

        <input
          type="number"
          placeholder="Max time"
          className="border p-2"
          onChange={(e) => setTime(e.target.value)}
        />

        <button
          onClick={fetchRecipes}
          className="bg-emerald-600 text-white px-4"
        >
          Search
        </button>
      </div>

      {/* LOADING */}
      {loading && (
        <p className="text-center text-slate-500">Loading recipes...</p>
      )}

      {/* EMPTY */}
      {!loading && recipes.length === 0 && (
        <p className="text-center text-slate-500">
          No recipes found
        </p>
      )}

      {/* RECIPES */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {recipes.map((recipe) => (
          <div
            key={recipe.id}
            className="border p-4 rounded shadow"
          >
            <img
              src={recipe.image}
              alt={recipe.title}
              className="h-40 w-full object-cover rounded"
            />

            <h3 className="font-bold mt-2">{recipe.title}</h3>

            <button
              onClick={() => navigate(`/rate/${recipe.id}`)}
              className="mt-3 w-full bg-emerald-600 text-white py-2 rounded"
            >
              Rate & Review
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
