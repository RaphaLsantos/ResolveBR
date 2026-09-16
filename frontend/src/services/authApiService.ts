import { api } from "@/lib/api"
import type { AuthResponse, LoginCredentials, RegisterData, User } from "@/types/auth"

type BackendUser = {
  id: string
  nome: string
  email: string
  cpf?: string
  telefone?: string
  role: string
}

type BackendAuthResponse = {
  accessToken: string
  refreshToken?: string
  user: BackendUser
}

export function normalizeBackendUser(user: BackendUser): User {
  return {
    id: user.id,
    name: user.nome,
    email: user.email,
    cpf: user.cpf,
    phone: user.telefone,
    role: user.role.toLowerCase() === "admin" ? "admin" : "citizen",
  }
}

export async function loginApi(credentials: LoginCredentials): Promise<AuthResponse> {
  const { data } = await api.post<BackendAuthResponse>("/auth/login", { email: credentials.email, senha: credentials.password })
  return { accessToken: data.accessToken, refreshToken: data.refreshToken, user: normalizeBackendUser(data.user) }
}

export async function registerApi(registerData: RegisterData): Promise<AuthResponse> {
  const { data } = await api.post<BackendAuthResponse>("/auth/register", { nome: registerData.name, email: registerData.email, cpf: registerData.cpf, telefone: registerData.phone, senha: registerData.password })
  return { accessToken: data.accessToken, refreshToken: data.refreshToken, user: normalizeBackendUser(data.user) }
}

export async function refreshApi(refreshToken: string): Promise<AuthResponse> {
  const { data } = await api.post<BackendAuthResponse>("/auth/refresh", { refreshToken })
  return { accessToken: data.accessToken, refreshToken: data.refreshToken, user: normalizeBackendUser(data.user) }
}

export async function logoutApi(refreshToken: string): Promise<void> {
  await api.post("/auth/logout", { refreshToken })
}
