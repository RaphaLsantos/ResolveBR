import { useState } from "react"
import { Link, useLocation, useNavigate } from "react-router"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/contexts/AuthContext"

const loginSchema = z.object({
  email: z.string().email("Digite um e-mail válido."),
  password: z.string().min(8, "A senha deve ter pelo menos 8 caracteres."),
})
type LoginForm = z.infer<typeof loginSchema>

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [serverError, setServerError] = useState<string | null>(null)
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<LoginForm>({ resolver: zodResolver(loginSchema) })

  const onSubmit = async (data: LoginForm) => {
    setServerError(null)
    try {
      await login(data)
      const from = (location.state as { from?: string } | null)?.from ?? "/dashboard"
      navigate(from, { replace: true })
    } catch (error) {
      setServerError(error instanceof Error ? error.message : "Não foi possível entrar.")
    }
  }

  return <div className="rounded-xl border bg-white p-6 shadow-sm sm:p-8"><h1 className="text-2xl font-bold text-slate-900">Entrar</h1><p className="mt-2 text-sm text-slate-600">Acompanhe suas ocorrências urbanas.</p>{serverError && <p role="alert" className="mt-4 rounded-md bg-red-50 p-3 text-sm text-red-700">{serverError}</p>}<form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4"><label className="block text-sm font-medium text-slate-700">E-mail<input {...register("email")} type="email" autoComplete="email" className="mt-1 w-full rounded-lg border px-3 py-2.5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100" placeholder="voce@email.com" />{errors.email && <span className="mt-1 block text-xs text-red-600">{errors.email.message}</span>}</label><label className="block text-sm font-medium text-slate-700">Senha<input {...register("password")} type="password" autoComplete="current-password" className="mt-1 w-full rounded-lg border px-3 py-2.5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100" placeholder="••••••••" />{errors.password && <span className="mt-1 block text-xs text-red-600">{errors.password.message}</span>}</label><Button type="submit" className="w-full" disabled={isSubmitting}>{isSubmitting ? "Entrando..." : "Entrar"}</Button></form><p className="mt-6 text-center text-sm text-slate-600">Ainda não tem conta? <Link to="/register" className="font-semibold text-blue-600 hover:underline">Cadastre-se</Link></p><p className="mt-4 text-center text-xs text-slate-500">Demo: demo@resolvebr.local / 123456</p></div>
}
