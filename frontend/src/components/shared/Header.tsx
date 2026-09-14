import { Menu, Bell } from "lucide-react"
import { Link } from "react-router"

export default function Header() {
  return (
    <header className="flex h-16 items-center justify-between border-b bg-white px-4 sm:px-6">
      <button type="button" className="rounded-md p-2 text-slate-600 hover:bg-slate-100 md:hidden" aria-label="Abrir menu">
        <Menu className="size-5" />
      </button>
      <div className="ml-auto flex items-center gap-3">
        <button type="button" className="rounded-md p-2 text-slate-600 hover:bg-slate-100" aria-label="Notificações">
          <Bell className="size-5" />
        </button>
        <Link to="/profile" className="flex size-9 items-center justify-center rounded-full bg-blue-100 text-sm font-semibold text-blue-700" aria-label="Abrir perfil">
          U
        </Link>
      </div>
    </header>
  )
}
