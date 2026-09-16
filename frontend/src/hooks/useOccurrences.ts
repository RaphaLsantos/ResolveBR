import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { recentOccurrences } from "@/mocks/dashboard"
import { createOccurrenceMock } from "@/services/occurrenceService"
import { createOccurrenceApi, getOccurrenceApi, getOccurrenceHistoryApi, listOccurrencesApi, updateOccurrenceStatusApi } from "@/services/occurrenceApiService"
import type { CreateOccurrenceData, Occurrence, OccurrenceHistoryItem } from "@/types/occurrence"

const useMocks = import.meta.env.VITE_USE_MOCKS !== "false"

async function listMock(): Promise<{ data: Occurrence[]; meta: { page: number; limit: number; total: number; totalPages: number } }> {
  return { data: recentOccurrences, meta: { page: 1, limit: recentOccurrences.length, total: recentOccurrences.length, totalPages: 1 } }
}

export function useOccurrences(params?: { status?: string }) {
  return useQuery({ queryKey: ["occurrences", params], queryFn: () => useMocks ? listMock() : listOccurrencesApi({ page: 1, limit: 100, status: params?.status }), })
}

export function useOccurrence(id: string | undefined) {
  return useQuery({ queryKey: ["occurrence", id], queryFn: async () => { if (!id) throw new Error("Identificador da ocorrência ausente."); return useMocks ? recentOccurrences.find((item) => item.id === id) ?? null : getOccurrenceApi(id) }, enabled: Boolean(id), })
}

export function useOccurrenceHistory(id: string | undefined) {
  return useQuery<OccurrenceHistoryItem[]>({ queryKey: ["occurrence-history", id], queryFn: async () => { if (!id) return []; return useMocks ? [] : getOccurrenceHistoryApi(id) }, enabled: Boolean(id), })
}

export function useCreateOccurrence() {
  const queryClient = useQueryClient()
  return useMutation({ mutationFn: (data: CreateOccurrenceData) => useMocks ? createOccurrenceMock(data) : createOccurrenceApi(data), onSuccess: (occurrence) => { queryClient.invalidateQueries({ queryKey: ["occurrences"] }); queryClient.setQueryData(["occurrence", occurrence.id], occurrence) }, })
}

export function useUpdateOccurrenceStatus() {
  const queryClient = useQueryClient()
  return useMutation({ mutationFn: ({ id, status }: { id: string; status: string }) => useMocks ? Promise.reject(new Error("Atualização de status exige a API real.")) : updateOccurrenceStatusApi(id, status), onSuccess: (occurrence) => { queryClient.invalidateQueries({ queryKey: ["occurrences"] }); queryClient.setQueryData(["occurrence", occurrence.id], occurrence) } })
}
