import { Menu, Bell, LogOut } from "lucide-react"
import { Link } from "react-router"
import { useAuth } from "@/contexts/AuthContext"

export default function Header() {
  const { user, logout } = useAuth()
  return <header className="flex h-16 items-center justify-between border-b bg-white px-4 sm:px-6"><button type="button" className="rounded-md p-2 text-slate-600 hover:bg-slate-100 md:hidden" aria-label="Abrir menu"><Menu className="size-5" /></button><div className="ml-auto flex items-center gap-3"><button type="button" className="rounded-md p-2 text-slate-600 hover:bg-slate-100" aria-label="Notificações"><Bell className="size-5" /></button><Link to="/profile" className="flex size-9 items-center justify-center rounded-full bg-blue-100 text-sm font-semibold text-blue-700" aria-label="Abrir perfil">{user?.name.charAt(0).toUpperCase() ?? "U"}</Link><button type="button" onClick={logout} className="rounded-md p-2 text-slate-600 hover:bg-slate-100" aria-label="Sair"><LogOut className="size-5" /></button></div></header>
}
