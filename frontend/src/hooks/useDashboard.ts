import { useMemo } from "react"
import { useOccurrences } from "@/hooks/useOccurrences"

export function useDashboard() {
  const query = useOccurrences()
  const summary = useMemo(() => {
    const occurrences = query.data?.data ?? []
    return {
      total: query.data?.meta.total ?? occurrences.length,
      open: occurrences.filter((item) => item.status === "open").length,
      inProgress: occurrences.filter((item) => item.status === "in_progress").length,
      resolved: occurrences.filter((item) => item.status === "resolved").length,
    }
  }, [query.data])
  return { ...query, summary, recentOccurrences: query.data?.data.slice(0, 5) ?? [] }
}
