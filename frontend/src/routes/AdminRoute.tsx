import { Navigate, Outlet, useLocation } from "react-router"
import { useAuth } from "@/contexts/AuthContext"

export default function AdminRoute() {
  const { user } = useAuth()
  const location = useLocation()
  if (user?.role !== "admin") return <Navigate to="/dashboard" replace state={{ from: location.pathname }} />
  return <Outlet />
}
