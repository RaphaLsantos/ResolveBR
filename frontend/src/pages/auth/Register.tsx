import { Link } from "react-router"
export default function Register() {
  return <div className="rounded-xl border bg-white p-6 shadow-sm"><h1 className="text-2xl font-bold text-slate-900">Criar conta</h1><p className="mt-2 text-sm text-slate-600">A tela de cadastro será implementada na próxima etapa.</p><Link to="/login" className="mt-6 inline-block text-sm font-semibold text-blue-600 hover:underline">Já tenho uma conta</Link></div>
}
