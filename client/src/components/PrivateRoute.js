import { Navigate } from "react-router-dom";

const PrivateRoute = ({ children }) => {
  const token = localStorage.getItem("token");

  console.log("🔐 Token in PrivateRoute:", token);

  if (!token) {
    console.log("❌ No token, redirecting to login");
    return <Navigate to="/" replace />;
  }

  console.log("✅ Token found, rendering protected page");
  return children;
};

export default PrivateRoute;

