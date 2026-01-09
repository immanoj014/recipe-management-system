import { Navigate, useLocation } from "react-router-dom";

export default function AuthRedirect({ children }) {
  const token = localStorage.getItem("token");
  const location = useLocation();

  // If logged in AND not already on home → force home
  if (token && location.pathname !== "/") {
    return <Navigate to="/" replace />;
  }

  return children;
}
