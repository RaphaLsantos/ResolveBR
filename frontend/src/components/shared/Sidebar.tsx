import { LayoutDashboard, MapPin, UserRound, PlusCircle, ShieldCheck } from "lucide-react"
import { NavLink } from "react-router"
import { useAuth } from "@/contexts/AuthContext"

const navigation = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/occurrences", label: "Minhas ocorrências", icon: MapPin },
  { to: "/profile", label: "Meu perfil", icon: UserRound },
]

export default function Sidebar() {
  const { user } = useAuth()
  return (
    <aside className="hidden w-64 shrink-0 border-r bg-white p-5 md:block">
      <NavLink to="/dashboard" className="mb-10 block text-xl font-bold tracking-tight text-slate-900">
        Resolve<span className="text-blue-600">BR</span>
      </NavLink>
      <nav aria-label="Navegação principal" className="space-y-1">
        {navigation.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                isActive ? "bg-blue-50 text-blue-700" : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              }`
            }
          >
            <Icon className="size-4" aria-hidden="true" />
            {label}
          </NavLink>
        ))}
        {user?.role === "admin" && <NavLink to="/admin" className={({ isActive }) => `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${isActive ? "bg-blue-50 text-blue-700" : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"}`}><ShieldCheck className="size-4" aria-hidden="true" />Painel admin</NavLink>}
      </nav>
      <NavLink to="/occurrences/new" className="mt-8 flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-3 py-2.5 text-sm font-semibold text-white hover:bg-blue-700">
        <PlusCircle className="size-4" aria-hidden="true" />
        Nova ocorrência
      </NavLink>
    </aside>
  )
}
