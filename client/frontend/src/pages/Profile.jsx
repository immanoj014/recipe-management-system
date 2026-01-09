import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Profile() {
  const navigate = useNavigate();

  const getUser = () => {
    try {
      const storedUser = localStorage.getItem("user");
      return storedUser ? JSON.parse(storedUser) : null;
    } catch {
      localStorage.removeItem("user");
      return null;
    }
  };

  const [user, setUser] = useState(getUser);
  const [diet, setDiet] = useState(user?.diet || "Vegetarian");
  const [skill, setSkill] = useState(user?.skill || "Beginner");

  // Redirect if not logged in
  if (!user) {
    navigate("/login");
    return null;
  }

  const handleSave = () => {
    const updatedUser = { ...user, diet, skill };
    localStorage.setItem("user", JSON.stringify(updatedUser));
    setUser(updatedUser);
    alert("Profile updated successfully ✅");
  };

  return (
    <section className="min-h-screen bg-slate-50 py-16">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-lg p-8">

        <h2 className="text-2xl font-bold text-slate-800 mb-6">
          👤 My Profile
        </h2>

        <div className="mb-6">
          <label className="block text-sm font-medium text-slate-600">Name</label>
          <input
            value={user.name}
            disabled
            className="w-full mt-1 px-4 py-2 border rounded-lg bg-gray-100"
          />
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium text-slate-600">Email</label>
          <input
            value={user.email}
            disabled
            className="w-full mt-1 px-4 py-2 border rounded-lg bg-gray-100"
          />
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium text-slate-600">
            Diet Preference
          </label>
          <select
            value={diet}
            onChange={(e) => setDiet(e.target.value)}
            className="w-full mt-1 px-4 py-2 border rounded-lg"
          >
            <option>Vegetarian</option>
            <option>Non-Vegetarian</option>
            <option>Vegan</option>
          </select>
        </div>

        <div className="mb-8">
          <label className="block text-sm font-medium text-slate-600">
            Cooking Skill
          </label>
          <select
            value={skill}
            onChange={(e) => setSkill(e.target.value)}
            className="w-full mt-1 px-4 py-2 border rounded-lg"
          >
            <option>Beginner</option>
            <option>Intermediate</option>
            <option>Expert</option>
          </select>
        </div>

        <button
          onClick={handleSave}
          className="bg-emerald-600 text-white px-6 py-3 rounded-xl hover:bg-emerald-700 transition"
        >
          Save Changes
        </button>
      </div>
    </section>
  );
}
