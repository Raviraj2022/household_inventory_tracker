// components/ProtectedRoute.tsx
import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

const ProtectedRoute = ({ children }: any) => {
  const { userInfo } = useSelector((state: any) => state.auth);

  // fallback to localStorage (important after refresh)
  const storedUser = JSON.parse(localStorage.getItem("userInfo") || "null");

  if (!userInfo?.token && !storedUser?.token) {
    return <Navigate to="/sign-in" />; // 👈 redirect to login
  }

  return children;
};

export default ProtectedRoute;