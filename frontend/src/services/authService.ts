import type { AuthResponse, LoginCredentials, RegisterData, User } from "@/types/auth"

const demoUser: User = {
  id: "demo-user",
  name: "Usuário ResolveBR",
  email: "demo@resolvebr.local",
  cpf: "00000000000",
  phone: "(00) 00000-0000",
  role: "citizen",
}

const wait = (milliseconds: number) => new Promise((resolve) => setTimeout(resolve, milliseconds))

export async function loginMock(credentials: LoginCredentials): Promise<AuthResponse> {
  await wait(400)

  if (credentials.email !== demoUser.email || credentials.password !== "12345678") {
    throw new Error("E-mail ou senha inválidos. Use demo@resolvebr.local e 123456.")
  }

  return { accessToken: "mock-access-token", user: demoUser }
}

export async function registerMock(data: RegisterData): Promise<AuthResponse> {
  await wait(400)

  return {
    accessToken: "mock-access-token",
    user: { ...demoUser, name: data.name, email: data.email, cpf: data.cpf, phone: data.phone },
  }
}
