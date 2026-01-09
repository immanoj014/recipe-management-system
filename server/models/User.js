import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  dietaryPreferences: [String],
  allergies: [String],
  cookingSkill: String,
});

export default mongoose.model("Users", userSchema);
