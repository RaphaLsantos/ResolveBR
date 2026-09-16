import { api } from "@/lib/api"
import { normalizeBackendUser } from "@/services/authApiService"
import type { UpdateProfileData, User } from "@/types/auth"

type BackendUser = {
  id: string
  nome: string
  email: string
  cpf?: string
  telefone?: string
  role: string
}

export async function getProfileApi(): Promise<User> {
  const { data } = await api.get<BackendUser>("/users/me")
  return normalizeBackendUser(data)
}

export async function updateProfileApi(data: UpdateProfileData): Promise<User> {
  const { data: response } = await api.put<BackendUser>("/users/me", { nome: data.name, telefone: data.phone })
  return normalizeBackendUser(response)
}
