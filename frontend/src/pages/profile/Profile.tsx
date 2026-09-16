import { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { CheckCircle2, LogOut, UserRound } from "lucide-react"
import { Button } from "@/components/ui/button"
import FormField from "@/components/occurrences/FormField"
import { useAuth } from "@/contexts/AuthContext"

const profileSchema = z.object({
  name: z.string().trim().min(2, "Digite seu nome.").max(120, "O nome deve ter no máximo 120 caracteres."),
  phone: z.string().trim().min(8, "Digite um telefone válido.").max(20, "O telefone deve ter no máximo 20 caracteres."),
})
type ProfileForm = z.infer<typeof profileSchema>

export default function Profile() {
  const { user, updateProfile, logout } = useAuth()
  const [feedback, setFeedback] = useState<string | null>(null)
  const [serverError, setServerError] = useState<string | null>(null)
  const { register, handleSubmit, reset, formState: { errors, isSubmitting, isDirty } } = useForm<ProfileForm>({ resolver: zodResolver(profileSchema) })

  useEffect(() => { if (user) reset({ name: user.name, phone: user.phone ?? "" }) }, [reset, user])

  const onSubmit = async (data: ProfileForm) => {
    setFeedback(null)
    setServerError(null)
    try {
      await updateProfile(data)
      setFeedback("Perfil atualizado com sucesso.")
    } catch (error) {
      setServerError(error instanceof Error ? error.message : "Não foi possível atualizar o perfil.")
    }
  }

  if (!user) return null

  return <section className="mx-auto max-w-3xl space-y-6"><div><p className="text-sm font-medium text-blue-600">Conta</p><h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">Meu perfil</h1><p className="mt-2 text-slate-600">Gerencie seus dados de acesso ao ResolveBR.</p></div><section className="flex items-center gap-4 rounded-xl border bg-white p-5 shadow-sm sm:p-6"><div className="flex size-16 items-center justify-center rounded-full bg-blue-100 text-2xl font-bold text-blue-700">{user.name.charAt(0).toUpperCase()}</div><div><h2 className="text-lg font-semibold text-slate-900">{user.name}</h2><p className="text-sm text-slate-500">{user.email}</p><span className="mt-2 inline-flex rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600">{user.role === "admin" ? "Administrador" : "Cidadão"}</span></div></section><section className="rounded-xl border bg-white p-5 shadow-sm sm:p-8"><div className="flex items-center gap-3"><UserRound className="size-5 text-blue-600" aria-hidden="true" /><div><h2 className="font-semibold text-slate-900">Dados pessoais</h2><p className="mt-1 text-sm text-slate-500">Atualize as informações permitidas pela sua conta.</p></div></div>{feedback && <p role="status" className="mt-5 flex items-center gap-2 rounded-lg bg-emerald-50 p-3 text-sm text-emerald-700"><CheckCircle2 className="size-4" aria-hidden="true" />{feedback}</p>}{serverError && <p role="alert" className="mt-5 rounded-lg bg-red-50 p-3 text-sm text-red-700">{serverError}</p>}<form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-5"><FormField {...register("name")} label="Nome" required error={errors.name?.message} autoComplete="name" /><FormField {...register("phone")} label="Telefone" required error={errors.phone?.message} type="tel" autoComplete="tel" placeholder="(11) 99999-9999" /><label className="block text-sm font-medium text-slate-700">E-mail<span className="mt-1 block rounded-lg border bg-slate-50 px-3 py-2.5 text-sm font-normal text-slate-500">{user.email}</span><span className="mt-1 block text-xs font-normal text-slate-500">O e-mail não pode ser alterado por este endpoint.</span></label><Button type="submit" disabled={isSubmitting || !isDirty}>{isSubmitting ? "Salvando..." : "Salvar alterações"}</Button></form></section><section className="rounded-xl border border-red-100 bg-red-50/50 p-5 sm:p-6"><div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center"><div><h2 className="font-semibold text-slate-900">Sair da conta</h2><p className="mt-1 text-sm text-slate-600">Encerre sua sessão neste dispositivo.</p></div><Button type="button" variant="destructive" onClick={() => void logout()}><LogOut className="size-4" aria-hidden="true" />Sair</Button></div></section></section>
}
