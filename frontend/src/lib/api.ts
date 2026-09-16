import axios from "axios"

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3000/api/v1"
const AUTH_STORAGE_KEY = "resolvebr-auth"

export const api = axios.create({
  baseURL: API_URL,
  headers: { "Content-Type": "application/json" },
})

api.interceptors.request.use((config) => {
  const storedSession = localStorage.getItem(AUTH_STORAGE_KEY)
  if (storedSession) {
    try {
      const session = JSON.parse(storedSession) as { accessToken?: string }
      if (session.accessToken) config.headers.Authorization = `Bearer ${session.accessToken}`
    } catch {
      localStorage.removeItem(AUTH_STORAGE_KEY)
    }
  }
  return config
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (axios.isAxiosError(error) && error.response?.status === 401) {
      localStorage.removeItem(AUTH_STORAGE_KEY)
      if (window.location.pathname !== "/login") window.location.assign("/login")
    }
    return Promise.reject(error)
  },
)

export function getApiErrorMessage(error: unknown, fallback = "Ocorreu um erro. Tente novamente.") {
  if (axios.isAxiosError(error)) {
    const responseMessage = error.response?.data?.message
    if (Array.isArray(responseMessage)) return responseMessage.join(" ")
    if (typeof responseMessage === "string") return responseMessage
  }
  return error instanceof Error ? error.message : fallback
}
