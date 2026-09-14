import { Link, useParams } from "react-router"
export default function OccurrenceDetails() {
  const { id } = useParams()
  return <section><Link to="/occurrences" className="text-sm font-semibold text-blue-600 hover:underline">← Voltar para ocorrências</Link><h1 className="mt-4 text-3xl font-bold text-slate-900">Detalhes da ocorrência</h1><p className="mt-2 text-slate-600">Identificador: {id}</p><div className="mt-8 rounded-xl border border-dashed bg-white p-10 text-center text-slate-600">O histórico e o status serão implementados junto com os dados da ocorrência.</div></section>
}
