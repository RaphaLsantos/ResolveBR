import { createBrowserRouter } from "react-router"
import Dashboard from "@/pages/dashboard/Dashboard"

const router = createBrowserRouter([
  {
    path: "/",
    element: <Dashboard />,
  },
  {
    path: "/dashboard",
    element: <Dashboard />,
  },
  {
    path: "*",
    element: <div>Página não encontrada</div>,
  },
])

export default router