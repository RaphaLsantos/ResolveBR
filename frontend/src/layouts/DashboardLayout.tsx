import { Link, NavLink, Outlet } from "react-router"
import { LayoutDashboard, MapPin, UserRound } from "lucide-react"
import Header from "@/components/shared/Header"
import Sidebar from "@/components/shared/Sidebar"

const navigation = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/occurrences", label: "Ocorrências", icon: MapPin },
  { to: "/profile", label: "Perfil", icon: UserRound },
]

export default function DashboardLayout() {
  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <Header />
        <nav aria-label="Navegação mobile" className="border-b bg-white px-4 py-2 md:hidden">
          <div className="flex gap-1 overflow-x-auto">
            {navigation.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `flex shrink-0 items-center gap-2 rounded-md px-3 py-2 text-sm font-medium ${
                    isActive ? "bg-blue-50 text-blue-700" : "text-slate-600"
                  }`
                }
              >
                <Icon className="size-4" aria-hidden="true" />
                {label}
              </NavLink>
            ))}
            <Link to="/occurrences/new" className="shrink-0 rounded-md px-3 py-2 text-sm font-semibold text-blue-700">
              + Nova ocorrência
            </Link>
          </div>
        </nav>
        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
