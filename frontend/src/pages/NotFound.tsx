import { Link } from "react-router"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-slate-50 px-6 text-center">
      <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">Erro 404</p>
      <h1 className="text-3xl font-bold text-slate-900">Página não encontrada</h1>
      <p className="max-w-md text-slate-600">O endereço acessado não existe ou foi movido.</p>
      <Button render={<Link to="/dashboard" />}>Voltar ao dashboard</Button>
    </main>
  )
}
