import { Check, Circle } from "lucide-react"
import type { OccurrenceHistoryItem } from "@/types/occurrence"
import OccurrenceStatusBadge from "@/components/dashboard/OccurrenceStatusBadge"

type OccurrenceTimelineProps = { items: OccurrenceHistoryItem[] }

export default function OccurrenceTimeline({ items }: OccurrenceTimelineProps) {
  return <section className="rounded-xl border bg-white p-5 shadow-sm sm:p-6"><h2 className="text-lg font-semibold text-slate-900">Histórico da ocorrência</h2><div className="mt-6 space-y-6">{items.map((item, index) => <div key={item.id} className="relative flex gap-4">{index < items.length - 1 && <span className="absolute left-[11px] top-7 h-[calc(100%+8px)] w-px bg-slate-200" aria-hidden="true" />}<div className={`relative flex size-6 shrink-0 items-center justify-center rounded-full ${item.completed ? "bg-emerald-100 text-emerald-600" : "bg-slate-100 text-slate-400"}`}>{item.completed ? <Check className="size-3.5" aria-hidden="true" /> : <Circle className="size-2.5 fill-current" aria-hidden="true" />}</div><div className="min-w-0 flex-1"><div className="flex flex-col justify-between gap-2 sm:flex-row"><div><h3 className="font-medium text-slate-900">{item.title}</h3><p className="mt-1 text-sm text-slate-500">{item.description}</p></div><div className="shrink-0"><OccurrenceStatusBadge status={item.status} /></div></div><p className="mt-2 text-xs text-slate-400">{item.date}</p></div></div>)}</div></section>
}
