import { createBrowserRouter, Navigate } from "react-router"
import AuthLayout from "@/layouts/AuthLayout"
import DashboardLayout from "@/layouts/DashboardLayout"
import ProtectedRoute from "@/routes/ProtectedRoute"
import NotFound from "@/pages/NotFound"
import Login from "@/pages/auth/Login"
import Register from "@/pages/auth/Register"
import Dashboard from "@/pages/dashboard/Dashboard"
import Occurrences from "@/pages/occurrences/Occurrences"
import NewOccurrence from "@/pages/occurrences/NewOccurrence"
import OccurrenceDetails from "@/pages/occurrences/OccurrenceDetails"
import Profile from "@/pages/profile/Profile"
import AdminRoute from "@/routes/AdminRoute"
import AdminDashboard from "@/pages/admin/AdminDashboard"

const router = createBrowserRouter([
  { element: <AuthLayout />, children: [{ path: "/login", element: <Login /> }, { path: "/register", element: <Register /> }] },
  { element: <ProtectedRoute />, children: [{ element: <DashboardLayout />, children: [
    { path: "/", element: <Navigate to="/dashboard" replace /> },
    { path: "/dashboard", element: <Dashboard /> },
    { path: "/occurrences", element: <Occurrences /> },
    { path: "/occurrences/new", element: <NewOccurrence /> },
    { path: "/occurrences/:id", element: <OccurrenceDetails /> },
    { path: "/profile", element: <Profile /> },
    { element: <AdminRoute />, children: [{ path: "/admin", element: <AdminDashboard /> }] },
  ] }] },
  { path: "*", element: <NotFound /> },
])

export default router
