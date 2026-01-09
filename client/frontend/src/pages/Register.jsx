import { useState } from "react";
import api from "../services/api";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    dietaryPreferences: "",
    allergies: "",
    cookingSkill: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

const handleRegister = async () => {
  try {
    console.log("Sending data:", form);

    const res = await api.post("/auth/register", {
      ...form,
      dietaryPreferences: form.dietaryPreferences.split(","),
      allergies: form.allergies.split(","),
    });

    console.log("Response:", res.data);
    alert("Account created successfully ✅");
  } catch (error) {
    console.error("Register error:", error.response?.data || error.message);
    alert("Registration failed ❌");
  }
};


  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center">
      <div className="bg-white rounded-xl shadow-md w-full max-w-lg p-8">
        
        <h2 className="text-2xl font-bold text-center mb-6 text-slate-800">
          Create your account
        </h2>

        {/* Name */}
        <input
          name="name"
          placeholder="Full Name"
          className="w-full border rounded-lg p-2 mb-4"
          onChange={handleChange}
        />

        {/* Email */}
        <input
          name="email"
          type="email"
          placeholder="Email address"
          className="w-full border rounded-lg p-2 mb-4"
          onChange={handleChange}
        />

        {/* Password */}
        <input
          name="password"
          type="password"
          placeholder="Password"
          className="w-full border rounded-lg p-2 mb-4"
          onChange={handleChange}
        />

        {/* Cooking Skill */}
        <select
          name="cookingSkill"
          className="w-full border rounded-lg p-2 mb-4"
          onChange={handleChange}
        >
          <option value="">Cooking Skill Level</option>
          <option value="Beginner">Beginner</option>
          <option value="Intermediate">Intermediate</option>
          <option value="Expert">Expert</option>
        </select>

        {/* Dietary Preferences */}
        <input
          name="dietaryPreferences"
          placeholder="Dietary Preferences (comma separated)"
          className="w-full border rounded-lg p-2 mb-4"
          onChange={handleChange}
        />

        {/* Allergies */}
        <input
          name="allergies"
          placeholder="Allergies (comma separated)"
          className="w-full border rounded-lg p-2 mb-6"
          onChange={handleChange}
        />

        <button
          onClick={handleRegister}
          className="w-full bg-emerald-600 text-white py-2 rounded-lg hover:bg-emerald-700 transition"
        >
          Sign Up
        </button>

        <p className="text-sm text-center text-slate-600 mt-4">
          Already have an account?{" "}
          <a href="/login" className="text-emerald-600 hover:underline">
            Login
          </a>
        </p>

      </div>
    </div>
  );
}
