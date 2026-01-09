import { Link } from "react-router-dom";

export default function RecipeCard({ recipe }) {
  return (
    <article className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition">
      
      <img
        src={recipe.image}
        alt={recipe.title}
        className="h-44 w-full object-cover"
      />

      <div className="p-4 space-y-2">
        <h3 className="font-semibold text-slate-800 line-clamp-2">
          {recipe.title}
        </h3>

        <div className="flex justify-between text-sm text-slate-500">
          <span>⏱ {recipe.readyInMinutes} min</span>
          <span>🥗 {recipe.diets?.[0] || "Regular"}</span>
        </div>

        <Link
          to={`/recipe/${recipe.id}`}
          className="block text-center text-sm font-medium text-emerald-600 border border-emerald-600 rounded-lg py-2 hover:bg-emerald-600 hover:text-white transition"
        >
          View Recipe
        </Link>
      </div>

    </article>
  );
}
