export type UserRole = "citizen" | "admin"

export type User = {
  id: string
  name: string
  email: string
  role: UserRole
}

export type LoginCredentials = {
  email: string
  password: string
}

export type RegisterData = {
  name: string
  email: string
  password: string
}

export type UpdateProfileData = Pick<User, "name" | "email">

export type AuthResponse = {
  accessToken: string
  user: User
}
