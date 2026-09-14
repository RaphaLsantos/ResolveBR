import { Link } from "react-router"
import { Button } from "@/components/ui/button"
export default function Occurrences() {
  return <section><div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center"><div><p className="text-sm font-medium text-blue-600">Acompanhamento</p><h1 className="text-3xl font-bold text-slate-900">Minhas ocorrências</h1></div><Button render={<Link to="/occurrences/new" />}>Nova ocorrência</Button></div><div className="mt-8 rounded-xl border border-dashed bg-white p-10 text-center text-slate-600">A lista de ocorrências será conectada aos mocks na próxima etapa.</div></section>
}
