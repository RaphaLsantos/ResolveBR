import { Link } from "react-router"
export default function NewOccurrence() {
  return <section><Link to="/occurrences" className="text-sm font-semibold text-blue-600 hover:underline">← Voltar para ocorrências</Link><h1 className="mt-4 text-3xl font-bold text-slate-900">Nova ocorrência</h1><div className="mt-8 rounded-xl border border-dashed bg-white p-10 text-center text-slate-600">O formulário com React Hook Form e Zod será implementado na próxima etapa.</div></section>
}
