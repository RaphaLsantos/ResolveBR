import { Search, SlidersHorizontal } from "lucide-react"
import type { OccurrenceStatus } from "@/types/occurrence"

type OccurrenceFiltersProps = {
  search: string
  status: OccurrenceStatus | "all"
  onSearchChange: (value: string) => void
  onStatusChange: (value: OccurrenceStatus | "all") => void
}

export default function OccurrenceFilters({ search, status, onSearchChange, onStatusChange }: OccurrenceFiltersProps) {
  return (
    <div className="flex flex-col gap-3 rounded-xl border bg-white p-4 shadow-sm sm:flex-row">
      <label className="relative block flex-1">
        <span className="sr-only">Buscar ocorrências</span>
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
        <input value={search} onChange={(event) => onSearchChange(event.target.value)} placeholder="Buscar por título ou endereço" className="w-full rounded-lg border bg-slate-50 py-2.5 pl-10 pr-3 text-sm outline-none transition-colors placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100" />
      </label>
      <label className="flex items-center gap-2 sm:w-52">
        <SlidersHorizontal className="size-4 shrink-0 text-slate-500" aria-hidden="true" />
        <span className="sr-only">Filtrar por status</span>
        <select value={status} onChange={(event) => onStatusChange(event.target.value as OccurrenceStatus | "all")} className="w-full rounded-lg border bg-slate-50 px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100">
          <option value="all">Todos os status</option>
          <option value="open">Abertas</option>
          <option value="in_progress">Em andamento</option>
          <option value="resolved">Resolvidas</option>
        </select>
      </label>
    </div>
  )
}
