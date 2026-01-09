import axios from "axios";

// GET ALL RECIPES (FIXED)
export const getRecipes = async (req, res) => {
  try {
    const { cuisine, mealType, diet, time } = req.query;

    // ✅ Build params dynamically
    const params = {
      apiKey: process.env.SPOONACULAR_API_KEY,
      number: 12, // always fetch some recipes
    };

    if (cuisine) params.cuisine = cuisine;
    if (mealType) params.type = mealType;
    if (diet) params.diet = diet;
    if (time) params.maxReadyTime = time;

    const response = await axios.get(
      "https://api.spoonacular.com/recipes/complexSearch",
      { params }
    );

    res.json(response.data.results);
  } catch (error) {
    console.error("Recipe fetch error:", error.message);
    res.status(500).json({ message: "Failed to fetch recipes" });
  }
};

// GET SINGLE RECIPE BY ID (NO CHANGE)
export const getRecipeById = async (req, res) => {
  try {
    const response = await axios.get(
      `https://api.spoonacular.com/recipes/${req.params.id}/information`,
      {
        params: {
          apiKey: process.env.SPOONACULAR_API_KEY,
        },
      }
    );

    res.json(response.data);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch recipe details" });
  }
};
