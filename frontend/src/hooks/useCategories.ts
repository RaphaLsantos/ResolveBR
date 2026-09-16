import { useQuery } from "@tanstack/react-query"
import { listCategoriesApi, mockCategories } from "@/services/categoryService"

const useMocks = import.meta.env.VITE_USE_MOCKS !== "false"

export function useCategories() {
  return useQuery({
    queryKey: ["categories"],
    queryFn: () => useMocks ? Promise.resolve(mockCategories) : listCategoriesApi(),
    staleTime: 5 * 60_000,
  })
}
