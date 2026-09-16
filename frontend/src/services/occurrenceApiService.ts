import { api } from "@/lib/api"
import type { CreateOccurrenceData, Occurrence, OccurrenceHistoryItem, OccurrenceStatus } from "@/types/occurrence"

type BackendHistory = { id: string; descricao?: string; createdAt: string; statusNovo: string; acao?: string }
type BackendOccurrence = { id: string; protocolo?: string; titulo: string; descricao: string; categoriaId: string; category?: { id: string; nome: string }; endereco?: string; cidade?: string; estado?: string; latitude?: number; longitude?: number; status: string; createdAt: string; history?: BackendHistory[] }
type OccurrenceListResponse = { data: BackendOccurrence[]; meta: { page: number; limit: number; total: number; totalPages: number } }

export type OccurrenceList = { data: Occurrence[]; meta: OccurrenceListResponse["meta"] }

function normalizeStatus(status: string): OccurrenceStatus {
  if (status === "OPEN") return "open"
  if (status === "RESOLVED" || status === "CANCELLED") return "resolved"
  return "in_progress"
}

function normalizeOccurrence(item: BackendOccurrence): Occurrence {
  return {
    id: item.id,
    protocol: item.protocolo,
    title: item.titulo,
    description: item.descricao,
    category: item.category?.nome ?? "Categoria",
    categoryId: item.categoriaId,
    location: [item.endereco, item.cidade, item.estado].filter(Boolean).join(", ") || "Localização não informada",
    coordinates: item.latitude !== undefined && item.longitude !== undefined ? { latitude: item.latitude, longitude: item.longitude } : undefined,
    status: normalizeStatus(item.status),
    createdAt: new Date(item.createdAt).toLocaleDateString("pt-BR"),
  }
}

export async function listOccurrencesApi(params?: { page?: number; limit?: number; status?: string; categoriaId?: string }): Promise<OccurrenceList> {
  const { data } = await api.get<OccurrenceListResponse>("/occurrences", { params })
  return { data: data.data.map(normalizeOccurrence), meta: data.meta }
}

export async function createOccurrenceApi(input: CreateOccurrenceData): Promise<Occurrence> {
  const { data } = await api.post<BackendOccurrence>("/occurrences", {
    titulo: input.title,
    descricao: input.description,
    categoriaId: input.categoryId,
    ...(input.coordinates ? { latitude: input.coordinates.latitude, longitude: input.coordinates.longitude } : {}),
  })
  return normalizeOccurrence(data)
}

export async function getOccurrenceApi(id: string): Promise<Occurrence> {
  const { data } = await api.get<BackendOccurrence>(`/occurrences/${id}`)
  return normalizeOccurrence(data)
}

export async function getOccurrenceHistoryApi(id: string): Promise<OccurrenceHistoryItem[]> {
  const { data } = await api.get<BackendHistory[]>(`/occurrences/${id}/history`)
  return data.map((item) => ({ id: item.id, title: item.acao ?? "Atualização", description: item.descricao ?? "Status atualizado", date: new Date(item.createdAt).toLocaleString("pt-BR"), status: normalizeStatus(item.statusNovo), completed: true, }))
}

export async function updateOccurrenceStatusApi(id: string, status: string): Promise<Occurrence> {
  const { data } = await api.patch<BackendOccurrence>(`/occurrences/${id}/status`, { status })
  return normalizeOccurrence(data)
}
