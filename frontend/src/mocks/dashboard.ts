import type { DashboardSummary, Occurrence } from "@/types/occurrence"

export const dashboardSummary: DashboardSummary = {
  total: 12,
  open: 5,
  inProgress: 4,
  resolved: 3,
}

export const recentOccurrences: Occurrence[] = [
  { id: "occ-001", title: "Buraco na rua principal", category: "Vias públicas", location: "Rua das Flores, 120", status: "in_progress", createdAt: "Hoje, 09:32" },
  { id: "occ-002", title: "Poste sem iluminação", category: "Iluminação pública", location: "Av. Brasil, 850", status: "open", createdAt: "Ontem, 18:10" },
  { id: "occ-003", title: "Vazamento de água", category: "Saneamento", location: "Rua da Paz, 45", status: "resolved", createdAt: "12 set, 14:20" },
  { id: "occ-004", title: "Lixeira danificada", category: "Limpeza urbana", location: "Praça Central", status: "open", createdAt: "10 set, 11:05" },
  { id: "occ-005", title: "Árvore caída na calçada", category: "Áreas verdes", location: "Rua das Acácias, 32", status: "in_progress", createdAt: "08 set, 16:40" },
  { id: "occ-006", title: "Semáforo com defeito", category: "Trânsito", location: "Av. Independência, 500", status: "resolved", createdAt: "05 set, 08:15" },
]
