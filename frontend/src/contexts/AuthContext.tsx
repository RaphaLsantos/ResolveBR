import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react"
import type { AuthResponse, LoginCredentials, RegisterData, UpdateProfileData, User } from "@/types/auth"
import { loginMock, registerMock } from "@/services/authService"
import { loginApi, registerApi } from "@/services/authApiService"
import { updateProfileMock } from "@/services/profileService"

const STORAGE_KEY = "resolvebr-auth"
const useMocks = import.meta.env.VITE_USE_MOCKS !== "false"

type AuthContextValue = {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (credentials: LoginCredentials) => Promise<void>
  register: (data: RegisterData) => Promise<void>
  updateProfile: (data: UpdateProfileData) => Promise<void>
  logout: () => void
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

function saveSession(response: AuthResponse) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(response))
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const storedSession = localStorage.getItem(STORAGE_KEY)
    if (storedSession) {
      try {
        const session = JSON.parse(storedSession) as AuthResponse
        setUser(session.user)
      } catch {
        localStorage.removeItem(STORAGE_KEY)
      }
    }
    setIsLoading(false)
  }, [])

  const value = useMemo<AuthContextValue>(() => ({
    user,
    isAuthenticated: user !== null,
    isLoading,
    async login(credentials) {
      const response = useMocks ? await loginMock(credentials) : await loginApi(credentials)
      saveSession(response)
      setUser(response.user)
    },
    async register(data) {
      const response = useMocks ? await registerMock(data) : await registerApi(data)
      saveSession(response)
      setUser(response.user)
    },
    async updateProfile(data) {
      if (!user) throw new Error("Nenhum usuário autenticado.")
      const updatedUser = await updateProfileMock(user, data)
      saveSession({ accessToken: "mock-access-token", user: updatedUser })
      setUser(updatedUser)
    },
    logout() {
      localStorage.removeItem(STORAGE_KEY)
      setUser(null)
    },
  }), [isLoading, user])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error("useAuth deve ser usado dentro de AuthProvider")
  return context
}
