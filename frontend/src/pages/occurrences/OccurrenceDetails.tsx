import { Link, useLocation, useNavigate, useParams } from "react-router"
import { ArrowLeft, ImagePlus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { recentOccurrences } from "@/mocks/dashboard"
import type { Occurrence, OccurrenceHistoryItem } from "@/types/occurrence"
import OccurrenceInfo from "@/components/occurrences/OccurrenceInfo"
import OccurrenceTimeline from "@/components/occurrences/OccurrenceTimeline"

type DetailsLocationState = { created?: boolean } | null

function buildHistory(occurrence: Occurrence): OccurrenceHistoryItem[] {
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
  const mockedOccurrence = recentOccurrences.find((occurrence) => occurrence.id === id)
  const occurrence: Occurrence | null = mockedOccurrence ?? (state?.created ? { id: id ?? "new", title: "Nova ocorrência", category: "Outro", location: "Localização será adicionada na próxima etapa", status: "open", createdAt: "Agora", description: "A descrição da ocorrência recém-criada será persistida quando a API estiver conectada." } : null)

  if (!occurrence) {
    return <section className="mx-auto max-w-3xl"><Link to="/occurrences" className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700"><ArrowLeft className="size-4" aria-hidden="true" />Voltar para ocorrências</Link><div className="mt-8 rounded-xl border border-dashed bg-white px-6 py-16 text-center"><h1 className="text-xl font-bold text-slate-900">Ocorrência não encontrada</h1><p className="mt-2 text-sm text-slate-500">Não foi possível encontrar uma ocorrência com o identificador informado.</p><Button className="mt-6" render={<Link to="/occurrences" />}>Ver ocorrências</Button></div></section>
  }

  return <section className="mx-auto max-w-5xl space-y-6"><div className="flex items-center justify-between gap-4"><button type="button" onClick={() => navigate(-1)} className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700"><ArrowLeft className="size-4" aria-hidden="true" />Voltar</button><span className="text-xs text-slate-400">ID: {occurrence.id}</span></div><div><p className="text-sm font-medium text-blue-600">Acompanhamento</p><h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">Detalhes da ocorrência</h1></div><OccurrenceInfo occurrence={occurrence} /><OccurrenceTimeline items={buildHistory(occurrence)} /><section className="rounded-xl border border-dashed bg-white p-5 sm:p-6"><div className="flex items-start gap-3"><ImagePlus className="mt-0.5 size-5 shrink-0 text-slate-400" aria-hidden="true" /><div><h2 className="font-semibold text-slate-900">Fotos da ocorrência</h2><p className="mt-1 text-sm text-slate-500">O upload de imagens será disponibilizado na próxima etapa.</p></div></div></section></section>
}
