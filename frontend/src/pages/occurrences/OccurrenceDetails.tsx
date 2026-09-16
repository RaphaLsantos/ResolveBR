import { Link, useLocation, useNavigate, useParams } from "react-router"
import { ArrowLeft, ImagePlus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useOccurrence, useOccurrenceHistory } from "@/hooks/useOccurrences"
import type { Occurrence, OccurrenceHistoryItem } from "@/types/occurrence"
import OccurrenceInfo from "@/components/occurrences/OccurrenceInfo"
import OccurrenceTimeline from "@/components/occurrences/OccurrenceTimeline"

type DetailsLocationState = { created?: boolean } | null

function buildMockHistory(occurrence: Occurrence): OccurrenceHistoryItem[] {
  const isInProgressOrResolved = occurrence.status === "in_progress" || occurrence.status === "resolved"
  const isResolved = occurrence.status === "resolved"
  return [
    { id: "reported", title: "Ocorrência registrada", description: "Sua solicitação foi recebida pelo ResolveBR.", date: occurrence.createdAt, status: "open", completed: true },
    { id: "review", title: "Em análise", description: "A ocorrência foi encaminhada para análise.", date: isInProgressOrResolved ? "Etapa concluída" : "Aguardando atualização", status: "in_progress", completed: isInProgressOrResolved },
    { id: "resolved", title: "Resolvida", description: "O problema foi marcado como resolvido.", date: isResolved ? "Etapa concluída" : "Aguardando resolução", status: "resolved", completed: isResolved },
  ]
}

export default function OccurrenceDetails() {
  const { id } = useParams()
  const location = useLocation()
  const navigate = useNavigate()
  const state = location.state as DetailsLocationState
  const occurrenceQuery = useOccurrence(id)
  const historyQuery = useOccurrenceHistory(id)
  const occurrence = occurrenceQuery.data ?? (state?.created ? { id: id ?? "new", title: "Nova ocorrência", category: "Outro", location: "Localização informada no registro", status: "open" as const, createdAt: "Agora", description: "A ocorrência foi registrada com sucesso." } : null)

  if (occurrenceQuery.isLoading) return <section className="mx-auto max-w-3xl rounded-xl border bg-white px-6 py-16 text-center text-sm text-slate-500">Carregando ocorrência...</section>
  if (occurrenceQuery.isError || !occurrence) return <section className="mx-auto max-w-3xl"><Link to="/occurrences" className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700"><ArrowLeft className="size-4" aria-hidden="true" />Voltar para ocorrências</Link><div className="mt-8 rounded-xl border border-dashed bg-white px-6 py-16 text-center"><h1 className="text-xl font-bold text-slate-900">Ocorrência não encontrada</h1><p className="mt-2 text-sm text-slate-500">Não foi possível encontrar uma ocorrência com o identificador informado.</p><Button className="mt-6" render={<Link to="/occurrences" />}>Ver ocorrências</Button></div></section>

  const history = historyQuery.data?.length ? historyQuery.data : buildMockHistory(occurrence)
  return <section className="mx-auto max-w-5xl space-y-6"><div className="flex items-center justify-between gap-4"><button type="button" onClick={() => navigate(-1)} className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700"><ArrowLeft className="size-4" aria-hidden="true" />Voltar</button><span className="text-xs text-slate-400">Protocolo: {occurrence.protocol ?? occurrence.id}</span></div><div><p className="text-sm font-medium text-blue-600">Acompanhamento</p><h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">Detalhes da ocorrência</h1></div><OccurrenceInfo occurrence={occurrence} />{historyQuery.isError ? <p role="alert" className="rounded-lg bg-amber-50 p-3 text-sm text-amber-800">Não foi possível carregar o histórico completo. Exibindo o resumo.</p> : null}<OccurrenceTimeline items={history} /><section className="rounded-xl border border-dashed bg-white p-5 sm:p-6"><div className="flex items-start gap-3"><ImagePlus className="mt-0.5 size-5 shrink-0 text-slate-400" aria-hidden="true" /><div><h2 className="font-semibold text-slate-900">Fotos da ocorrência</h2><p className="mt-1 text-sm text-slate-500">O endpoint de upload ainda precisa ser definido pelo backend.</p></div></div></section></section>
}
