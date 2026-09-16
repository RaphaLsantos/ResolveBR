export type UserRole = "citizen" | "admin"

export type User = {
  id: string
  name: string
  email: string
  cpf?: string
  phone?: string
  role: UserRole
}

export type LoginCredentials = {
  email: string
  password: string
}

export type RegisterData = {
  name: string
  email: string
  cpf: string
  phone: string
  password: string
}

export type UpdateProfileData = Pick<User, "name" | "phone">

export type AuthResponse = {
  accessToken: string
  refreshToken?: string
  user: User
}
