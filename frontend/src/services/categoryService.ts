import { api } from "@/lib/api"
import type { Category } from "@/types/category"

type BackendCategory = { id: string; nome: string; icone?: string; cor?: string }
type CategoryResponse = { data: BackendCategory[] }

export const mockCategories: Category[] = [
  { id: "11111111-1111-4111-8111-111111111111", name: "Vias públicas" },
  { id: "22222222-2222-4222-8222-222222222222", name: "Iluminação pública" },
  { id: "33333333-3333-4333-8333-333333333333", name: "Saneamento" },
  { id: "44444444-4444-4444-8444-444444444444", name: "Limpeza urbana" },
  { id: "55555555-5555-4555-8555-555555555555", name: "Áreas verdes" },
  { id: "66666666-6666-4666-8666-666666666666", name: "Trânsito" },
  { id: "77777777-7777-4777-8777-777777777777", name: "Outro" },
]

function normalizeCategory(category: BackendCategory): Category {
  return { id: category.id, name: category.nome, icon: category.icone, color: category.cor }
}

export async function listCategoriesApi(): Promise<Category[]> {
  const { data } = await api.get<CategoryResponse>("/categories", { params: { page: 1, limit: 100, status: "ACTIVE" } })
  return data.data.map(normalizeCategory)
}
