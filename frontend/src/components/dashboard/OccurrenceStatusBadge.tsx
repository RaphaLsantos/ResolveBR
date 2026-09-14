import type { OccurrenceStatus } from "@/types/occurrence"

type OccurrenceStatusBadgeProps = { status: OccurrenceStatus }

const statusConfig = {
  open: { label: "Aberta", className: "bg-blue-50 text-blue-700" },
  in_progress: { label: "Em andamento", className: "bg-amber-50 text-amber-700" },
  resolved: { label: "Resolvida", className: "bg-emerald-50 text-emerald-700" },
}

export default function OccurrenceStatusBadge({ status }: OccurrenceStatusBadgeProps) {
  const config = statusConfig[status]
  return <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${config.className}`}>{config.label}</span>
}
