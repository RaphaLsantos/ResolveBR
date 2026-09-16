import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react"
import type { AuthResponse, LoginCredentials, RegisterData, UpdateProfileData, User } from "@/types/auth"
import { loginMock, registerMock } from "@/services/authService"
import { loginApi, logoutApi, refreshApi, registerApi } from "@/services/authApiService"
import { updateProfileMock } from "@/services/profileService"
import { getProfileApi, updateProfileApi } from "@/services/profileApiService"

const STORAGE_KEY = "resolvebr-auth"
const useMocks = import.meta.env.VITE_USE_MOCKS !== "false"

type AuthContextValue = {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (credentials: LoginCredentials) => Promise<void>
  register: (data: RegisterData) => Promise<void>
  updateProfile: (data: UpdateProfileData) => Promise<void>
  logout: () => Promise<void>
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

function saveSession(response: AuthResponse) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(response))
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    let active = true
    const storedSession = localStorage.getItem(STORAGE_KEY)
    if (storedSession) {
      void (async () => {
        try {
        const session = JSON.parse(storedSession) as AuthResponse
          if (!useMocks && session.refreshToken) {
            const refreshedSession = await refreshApi(session.refreshToken)
            saveSession(refreshedSession)
            const profile = await getProfileApi()
            if (active) { saveSession({ ...refreshedSession, user: profile }); setUser(profile) }
          } else if (active) setUser(session.user)
        } catch {
          localStorage.removeItem(STORAGE_KEY)
        } finally {
          if (active) setIsLoading(false)
        }
      })()
    } else {
      setIsLoading(false)
    }
    return () => { active = false }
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
      const updatedUser = useMocks ? await updateProfileMock(user, data) : await updateProfileApi(data)
      const storedSession = localStorage.getItem(STORAGE_KEY)
      const accessToken = storedSession ? (JSON.parse(storedSession) as AuthResponse).accessToken : "mock-access-token"
      saveSession({ accessToken, user: updatedUser })
      setUser(updatedUser)
    },
    async logout() {
      const storedSession = localStorage.getItem(STORAGE_KEY)
      if (!useMocks && storedSession) {
        try {
          const session = JSON.parse(storedSession) as AuthResponse
          if (session.refreshToken) await logoutApi(session.refreshToken)
        } catch {
          // A sessão local deve ser limpa mesmo quando a API já não responde.
        }
      }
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
