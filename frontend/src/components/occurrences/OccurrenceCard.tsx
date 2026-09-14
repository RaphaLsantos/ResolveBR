import { CalendarDays, ChevronRight, MapPin } from "lucide-react"
import { Link } from "react-router"
import type { Occurrence } from "@/types/occurrence"
import OccurrenceStatusBadge from "@/components/dashboard/OccurrenceStatusBadge"

type OccurrenceCardProps = { occurrence: Occurrence }

export default function OccurrenceCard({ occurrence }: OccurrenceCardProps) {
  return (
    <Link to={`/occurrences/${occurrence.id}`} className="group block rounded-xl border bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-xs font-medium uppercase tracking-wide text-blue-600">{occurrence.category}</p>
          <h2 className="mt-1 truncate text-lg font-semibold text-slate-900">{occurrence.title}</h2>
        </div>
        <ChevronRight className="mt-1 size-5 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-blue-600" aria-hidden="true" />
      </div>
      <div className="mt-5 space-y-2 text-sm text-slate-500">
        <p className="flex items-center gap-2"><MapPin className="size-4 shrink-0" aria-hidden="true" />{occurrence.location}</p>
        <p className="flex items-center gap-2"><CalendarDays className="size-4 shrink-0" aria-hidden="true" />Registrada em {occurrence.createdAt}</p>
      </div>
      <div className="mt-5 border-t pt-4"><OccurrenceStatusBadge status={occurrence.status} /></div>
    </Link>
  )
}
