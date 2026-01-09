import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  // ✅ Always read fresh user from localStorage
  let user = null;
  try {
    const storedUser = localStorage.getItem("user");
    user = storedUser ? JSON.parse(storedUser) : null;
  } catch {
    localStorage.removeItem("user");
    user = null;
  }

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* LOGO */}
        <Link to="/" className="text-xl font-bold text-emerald-600">
          RecipeHub
        </Link>

        {/* NAV LINKS */}
        <nav className="flex gap-6 items-center text-sm font-medium text-slate-700">
          <Link to="/" className="hover:text-emerald-600">
            Home
          </Link>

          <Link to="/recipes" className="hover:text-emerald-600">
            Recipes
          </Link>

          {/* NOT LOGGED IN */}
          {!user && (
            <>
              <Link to="/login" className="hover:text-emerald-600">
                Login
              </Link>

              <Link
                to="/register"
                className="bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700"
              >
                Register
              </Link>
            </>
          )}

          {/* LOGGED IN */}
          {user && (
            <>
              <Link to="/profile" className="hover:text-emerald-600">
                Profile
              </Link>

              <span className="text-slate-600">
                Hi, <b>{user.name}</b>
              </span>

              <button
                onClick={handleLogout}
                className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
              >
                Logout
              </button>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
