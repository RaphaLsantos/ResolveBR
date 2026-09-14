import { ArrowRight, MapPin } from "lucide-react"
import { Link } from "react-router"
import type { Occurrence } from "@/types/occurrence"
import OccurrenceStatusBadge from "@/components/dashboard/OccurrenceStatusBadge"

type RecentOccurrencesProps = { occurrences: Occurrence[] }

export default function RecentOccurrences({ occurrences }: RecentOccurrencesProps) {
  return (
    <section className="rounded-xl border bg-white shadow-sm">
      <div className="flex items-center justify-between border-b px-5 py-4">
        <div>
          <h2 className="font-semibold text-slate-900">Ocorrências recentes</h2>
          <p className="mt-1 text-sm text-slate-500">Acompanhe as últimas solicitações registradas.</p>
        </div>
        <Link to="/occurrences" className="hidden items-center gap-1 text-sm font-semibold text-blue-600 hover:text-blue-700 sm:flex">
          Ver todas <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
      {occurrences.length === 0 ? (
        <div className="px-5 py-10 text-center text-sm text-slate-500">Você ainda não registrou ocorrências.</div>
      ) : (
        <div className="divide-y">
          {occurrences.map((occurrence) => (
            <Link key={occurrence.id} to={`/occurrences/${occurrence.id}`} className="block px-5 py-4 transition-colors hover:bg-slate-50">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <h3 className="truncate font-medium text-slate-900">{occurrence.title}</h3>
                  <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-500"><MapPin className="size-3.5 shrink-0" aria-hidden="true" />{occurrence.location}</p>
                </div>
                <div className="flex items-center justify-between gap-4 sm:block sm:text-right"><OccurrenceStatusBadge status={occurrence.status} /><p className="mt-1 text-xs text-slate-400">{occurrence.createdAt}</p></div>
              </div>
            </Link>
          ))}
        </div>
      )}
      <Link to="/occurrences" className="flex items-center justify-center gap-1 border-t px-5 py-3 text-sm font-semibold text-blue-600 hover:bg-slate-50 sm:hidden">Ver todas <ArrowRight className="size-4" aria-hidden="true" /></Link>
    </section>
  )
}
