import express from "express";
import {
  getRecipes,
  getRecipeById,
} from "../controllers/recipeController.js";

const router = express.Router();

// Get all recipes
router.get("/", getRecipes);

// ✅ Get recipe by ID
router.get("/:id", getRecipeById);

export default router;
