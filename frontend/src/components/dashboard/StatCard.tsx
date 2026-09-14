import type { LucideIcon } from "lucide-react"

type StatCardProps = {
  label: string
  value: number
  icon: LucideIcon
  tone: "blue" | "amber" | "violet" | "emerald"
}

const toneClasses = {
  blue: "bg-blue-50 text-blue-600",
  amber: "bg-amber-50 text-amber-600",
  violet: "bg-violet-50 text-violet-600",
  emerald: "bg-emerald-50 text-emerald-600",
}

export default function StatCard({ label, value, icon: Icon, tone }: StatCardProps) {
  return (
    <article className="rounded-xl border bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-slate-500">{label}</p>
          <p className="mt-3 text-3xl font-bold tracking-tight text-slate-900">{value}</p>
        </div>
        <div className={`rounded-lg p-2.5 ${toneClasses[tone]}`}>
          <Icon className="size-5" aria-hidden="true" />
        </div>
      </div>
    </article>
  )
}
