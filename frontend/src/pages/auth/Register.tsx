import { useState } from "react"
import { Link, useNavigate } from "react-router"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/contexts/AuthContext"

const registerSchema = z.object({
  name: z.string().trim().min(2, "Digite seu nome."),
  email: z.string().email("Digite um e-mail válido."),
  cpf: z.string().regex(/^\d{11}$/, "O CPF deve conter 11 dígitos, sem pontuação."),
  phone: z.string().min(8, "Digite um telefone válido."),
  password: z.string().min(8, "A senha deve ter pelo menos 8 caracteres."),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, { path: ["confirmPassword"], message: "As senhas precisam ser iguais." })

type RegisterForm = z.infer<typeof registerSchema>

const inputClassName = "mt-1 w-full rounded-lg border px-3 py-2.5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"

export default function Register() {
  const { register: registerUser } = useAuth()
  const navigate = useNavigate()
  const [serverError, setServerError] = useState<string | null>(null)
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<RegisterForm>({ resolver: zodResolver(registerSchema) })
  const onSubmit = async ({ confirmPassword: _confirmPassword, ...data }: RegisterForm) => { setServerError(null); try { await registerUser(data); navigate("/dashboard", { replace: true }) } catch (error) { setServerError(error instanceof Error ? error.message : "Não foi possível criar a conta.") } }

  return <div className="rounded-xl border bg-white p-6 shadow-sm sm:p-8"><h1 className="text-2xl font-bold text-slate-900">Criar conta</h1><p className="mt-2 text-sm text-slate-600">Comece a acompanhar os problemas da sua cidade.</p>{serverError && <p role="alert" className="mt-4 rounded-md bg-red-50 p-3 text-sm text-red-700">{serverError}</p>}<form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4"><label className="block text-sm font-medium text-slate-700">Nome<input {...register("name")} autoComplete="name" className={inputClassName} />{errors.name && <span className="mt-1 block text-xs text-red-600">{errors.name.message}</span>}</label><label className="block text-sm font-medium text-slate-700">E-mail<input {...register("email")} type="email" autoComplete="email" className={inputClassName} />{errors.email && <span className="mt-1 block text-xs text-red-600">{errors.email.message}</span>}</label><label className="block text-sm font-medium text-slate-700">CPF<input {...register("cpf")} inputMode="numeric" autoComplete="off" placeholder="Somente 11 dígitos" className={inputClassName} />{errors.cpf && <span className="mt-1 block text-xs text-red-600">{errors.cpf.message}</span>}</label><label className="block text-sm font-medium text-slate-700">Telefone<input {...register("phone")} type="tel" autoComplete="tel" placeholder="(11) 99999-9999" className={inputClassName} />{errors.phone && <span className="mt-1 block text-xs text-red-600">{errors.phone.message}</span>}</label><label className="block text-sm font-medium text-slate-700">Senha<input {...register("password")} type="password" autoComplete="new-password" className={inputClassName} />{errors.password && <span className="mt-1 block text-xs text-red-600">{errors.password.message}</span>}</label><label className="block text-sm font-medium text-slate-700">Confirmar senha<input {...register("confirmPassword")} type="password" autoComplete="new-password" className={inputClassName} />{errors.confirmPassword && <span className="mt-1 block text-xs text-red-600">{errors.confirmPassword.message}</span>}</label><Button type="submit" className="w-full" disabled={isSubmitting}>{isSubmitting ? "Criando conta..." : "Criar conta"}</Button></form><p className="mt-6 text-center text-sm text-slate-600">Já tem uma conta? <Link to="/login" className="font-semibold text-blue-600 hover:underline">Entrar</Link></p></div>
}
