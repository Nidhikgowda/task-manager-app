import { Navigate, Outlet, UseLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function AdminRoute() {
  const { user } = useAuth();

  if (user?.role !== "admin") {
    return <Navigate to="/not-found" />;
  }
  return <Outlet />;
}