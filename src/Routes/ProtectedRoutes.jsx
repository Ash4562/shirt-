import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  // ✅ Check token or any auth flag from localStorage
  const isAuthenticated = localStorage.getItem("token");

  // ✅ If not authenticated → redirect to login
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

export default ProtectedRoute;
