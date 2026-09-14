import { useMemo, useState } from "react"
import { Link } from "react-router"
import { Button } from "@/components/ui/button"
import { recentOccurrences } from "@/mocks/dashboard"
import type { OccurrenceStatus } from "@/types/occurrence"
import OccurrenceCard from "@/components/occurrences/OccurrenceCard"
import OccurrenceFilters from "@/components/occurrences/OccurrenceFilters"

export default function Occurrences() {
  const [search, setSearch] = useState("")
  const [status, setStatus] = useState<OccurrenceStatus | "all">("all")

  const filteredOccurrences = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase()
    return recentOccurrences.filter((occurrence) => {
      const matchesSearch = !normalizedSearch || `${occurrence.title} ${occurrence.location} ${occurrence.category}`.toLowerCase().includes(normalizedSearch)
      const matchesStatus = status === "all" || occurrence.status === status
      return matchesSearch && matchesStatus
    })
  }, [search, status])

  return <section className="mx-auto max-w-7xl space-y-6"><div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><p className="text-sm font-medium text-blue-600">Acompanhamento</p><h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">Minhas ocorrências</h1><p className="mt-2 text-slate-600">Consulte o andamento das solicitações que você registrou.</p></div><Button render={<Link to="/occurrences/new" />}>Nova ocorrência</Button></div><OccurrenceFilters search={search} status={status} onSearchChange={setSearch} onStatusChange={setStatus} /><div className="flex items-center justify-between"><p className="text-sm text-slate-500">{filteredOccurrences.length} {filteredOccurrences.length === 1 ? "ocorrência encontrada" : "ocorrências encontradas"}</p>{(search || status !== "all") && <button type="button" onClick={() => { setSearch(""); setStatus("all") }} className="text-sm font-semibold text-blue-600 hover:text-blue-700">Limpar filtros</button>}</div>{filteredOccurrences.length === 0 ? <div className="rounded-xl border border-dashed bg-white px-6 py-16 text-center"><p className="font-semibold text-slate-900">Nenhuma ocorrência encontrada</p><p className="mt-2 text-sm text-slate-500">Tente ajustar os filtros ou registre uma nova ocorrência.</p></div> : <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{filteredOccurrences.map((occurrence) => <OccurrenceCard key={occurrence.id} occurrence={occurrence} />)}</div>}</section>
}
