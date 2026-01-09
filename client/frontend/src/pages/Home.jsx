import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Home() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  return (
    <>
      {/* HERO SECTION */}
      <section className="bg-gradient-to-br from-emerald-700 via-teal-600 to-cyan-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20 sm:py-28 text-center">
          <span className="inline-block mb-5 px-5 py-1.5 text-xs sm:text-sm bg-white/20 backdrop-blur rounded-full tracking-wide">
            🍳 Smart Recipe Recommendation
          </span>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold mb-6 leading-tight">
            Cook Smarter.<br />Eat Better.
          </h1>

          <p className="text-base sm:text-lg md:text-xl opacity-90 max-w-2xl mx-auto mb-10">
            Discover personalized recipes based on your diet, ingredients,
            and cooking preferences.
          </p>

          {/* SEARCH BAR */}
          <div className="max-w-2xl mx-auto bg-white rounded-2xl flex flex-col sm:flex-row overflow-hidden shadow-2xl">
            <input
              type="text"
              placeholder="Search recipes, cuisines, ingredients..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="flex-1 px-5 py-4 text-slate-700 outline-none text-sm sm:text-base"
            />
            <button
              onClick={() => navigate(`/recipes?search=${search}`)}
              className="bg-emerald-600 px-8 py-4 text-white font-semibold hover:bg-emerald-700 transition"
            >
              Search
            </button>
          </div>

          {/* CTA BUTTONS */}
          <div className="flex flex-col sm:flex-row justify-center gap-4 mt-10">
            <button
              onClick={() => navigate("/recipes")}
              className="bg-white text-emerald-700 px-7 py-3 rounded-xl font-semibold hover:bg-gray-100 transition"
            >
              Explore Recipes
            </button>
            <button
              onClick={() => navigate("/register")}
              className="border border-white px-7 py-3 rounded-xl font-semibold hover:bg-white hover:text-emerald-700 transition"
            >
              Get Started
            </button>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-center mb-12 text-slate-800">
            How RecipeHub Works
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {howItWorks.map((item) => (
              <div
                key={item.title}
                className="bg-white p-8 rounded-2xl text-center shadow-md hover:shadow-xl transition"
              >
                <div className="text-5xl mb-5">{item.icon}</div>
                <h3 className="font-semibold text-lg mb-2 text-slate-800">
                  {item.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-bold mb-10 text-slate-800 text-center">
            Explore by Category
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            {categories.map((cat) => (
              <div
                key={cat.title}
                onClick={() => navigate(`/recipes?mealType=${cat.title}`)}
                className="bg-slate-50 rounded-2xl p-6 text-center shadow hover:-translate-y-1 hover:shadow-xl transition cursor-pointer"
              >
                <div className="text-4xl mb-3">{cat.icon}</div>
                <h3 className="font-semibold text-slate-700 text-sm sm:text-base">
                  {cat.title}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TRENDING RECIPES */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-bold mb-10 text-slate-800 text-center">
            Trending Today 🔥
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {trending.map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition"
              >
                <div className="relative">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-48 w-full object-cover"
                  />
                  <span className="absolute top-3 right-3 bg-white px-3 py-1 rounded-full text-xs shadow font-semibold">
                    ⭐ {item.rating}
                  </span>
                </div>

                <div className="p-5">
                  <h3 className="font-semibold text-slate-800 text-base">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-500 mt-1">
                    ⏱ {item.time} mins
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-slate-900 text-slate-400 py-10">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h3 className="text-xl font-bold text-white mb-2">
            RecipeHub
          </h3>
          <p className="text-sm mb-3">
            Personalized Recipe Management System
          </p>
          <p className="text-xs text-slate-500">
            © 2026 RecipeHub. All rights reserved.
          </p>
        </div>
      </footer>
    </>
  );
}

/* ================= DATA ================= */

const howItWorks = [
  {
    title: "Create Profile",
    desc: "Set your dietary preferences, allergies, and cooking skill.",
    icon: "👤",
  },
  {
    title: "Discover Recipes",
    desc: "Browse recipes fetched from a powerful recipe database.",
    icon: "🔍",
  },
  {
    title: "Rate & Review",
    desc: "Share feedback and help others choose better meals.",
    icon: "⭐",
  },
];

const categories = [
  { title: "Breakfast", icon: "🍳" },
  { title: "Lunch", icon: "🍱" },
  { title: "Dinner", icon: "🍛" },
  { title: "Desserts", icon: "🍰" },
];

const trending = [
  {
    title: "Paneer Butter Masala",
    time: 30,
    rating: 4.6,
    image:
      "https://j6e2i8c9.delivery.rocketcdn.me/wp-content/uploads/2020/12/Paneer-butter-masala-recipe-3.jpg",
  },
  {
    title: "Veg Biryani",
    time: 45,
    rating: 4.7,
    image:
      "https://product-assets.faasos.io/eatsure/production/veg-biryani-online.jpeg",
  },
  {
    title: "Healthy Salad Bowl",
    time: 15,
    rating: 4.4,
    image:
      "https://cdn.loveandlemons.com/wp-content/uploads/2019/05/IMG_18225-taco-salad.jpg",
  },
  {
    title: "Chicken Biryani",
    time: 40,
    rating: 4.7,
    image:
      "https://www.cubesnjuliennes.com/wp-content/uploads/2020/07/Chicken-Biryani-Recipe.jpg",
  },

  // 🔥 NEW ITEMS
  {
    title: "Masala Dosa",
    time: 25,
    rating: 4.8,
    image:
      "https://www.indianhealthyrecipes.com/wp-content/uploads/2021/06/masala-dosa.jpg",
  },
  {
    title: "Butter Naan & Dal Makhani",
    time: 35,
    rating: 4.6,
    image:
      "https://img-global.cpcdn.com/recipes/7650b1942bfd97c4/680x781cq80/dal-makhani-and-butter-naan-recipe-main-photo.jpg",
  },
  {
    title: "Chicken Tikka",
    time: 30,
    rating: 4.5,
    image:
      "https://www.whiskaffair.com/wp-content/uploads/2020/06/Chicken-Tikka-2-1-1200x1800.jpg",
  },
  {
    title: "Pasta Alfredo",
    time: 20,
    rating: 4.3,
    image:
      "https://www.modernhoney.com/wp-content/uploads/2018/08/Fettuccine-Alfredo-Recipe-1.jpg",
  },
  {
    title: "Veg Manchurian",
    time: 25,
    rating: 4.4,
    image:
      "https://i.ytimg.com/vi/xkMbJCtaaqA/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLDrMLgdijp9TJ92IUYugdtisp2tIw",
  },

];

