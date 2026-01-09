import mongoose from "mongoose";

const reviewSchema = new mongoose.Schema(
  {
    recipeId: String,
    userName: String,
    rating: Number,
    comment: String,
  },
  { timestamps: true }
);

export default mongoose.model("Review", reviewSchema);
