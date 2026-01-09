import Review from "../models/Review.js";

export const addReview = async (req, res) => {
  try {
    await Review.create(req.body);
    res.json({ message: "Review added successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to add review" });
  }
};

export const getReviews = async (req, res) => {
  try {
    const reviews = await Review.find({ recipeId: req.params.id });
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch reviews" });
  }
};
