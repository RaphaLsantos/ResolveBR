import { useState } from "react"
import { Link, useNavigate } from "react-router"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { ArrowLeft, CheckCircle2, MapPin, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import FormField from "@/components/occurrences/FormField"
import PhotoUploader from "@/components/occurrences/PhotoUploader"
import LocationPicker from "@/components/occurrences/LocationPicker"
import { useCreateOccurrence } from "@/hooks/useOccurrences"
import { useGeolocation } from "@/hooks/useGeolocation"
import { useCategories } from "@/hooks/useCategories"

const occurrenceSchema = z.object({
  title: z.string().trim().min(5, "O título deve ter pelo menos 5 caracteres.").max(120, "O título deve ter no máximo 120 caracteres."),
  categoryId: z.string().uuid("Selecione uma categoria válida."),
  description: z.string().trim().min(20, "A descrição deve ter pelo menos 20 caracteres.").max(2000, "A descrição deve ter no máximo 2000 caracteres."),
})

type OccurrenceForm = z.infer<typeof occurrenceSchema>

export default function NewOccurrence() {
  const navigate = useNavigate()
  const [serverError, setServerError] = useState<string | null>(null)
  const [photos, setPhotos] = useState<File[]>([])
  const { coordinates, state: locationState, error: locationError, requestLocation } = useGeolocation()
  const createOccurrence = useCreateOccurrence()
  const { data: categories = [], isLoading: isCategoriesLoading, isError: isCategoriesError } = useCategories()
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<OccurrenceForm>({ resolver: zodResolver(occurrenceSchema) })

  const onSubmit = async (data: OccurrenceForm) => {
    setServerError(null)
    try {
      const occurrence = await createOccurrence.mutateAsync({ ...data, photos, coordinates })
      navigate(`/occurrences/${occurrence.id}`, { state: { created: true } })
    } catch (error) {
      setServerError(error instanceof Error ? error.message : "Não foi possível registrar a ocorrência.")
    }
  }

  return <section className="mx-auto max-w-3xl"><Link to="/occurrences" className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700"><ArrowLeft className="size-4" aria-hidden="true" />Voltar para ocorrências</Link><div className="mt-5"><p className="text-sm font-medium text-blue-600">Novo registro</p><h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">Registrar ocorrência</h1><p className="mt-2 text-slate-600">Descreva o problema para que ele possa ser encaminhado ao responsável.</p></div><div className="mt-8 rounded-xl border bg-white p-5 shadow-sm sm:p-8"><div className="mb-7 flex gap-3 rounded-lg bg-blue-50 p-4 text-sm text-blue-800"><MapPin className="mt-0.5 size-5 shrink-0" aria-hidden="true" /><p>A localização é opcional e ajuda a encaminhar o atendimento. Você também pode anexar fotos.</p></div>{serverError && <p role="alert" className="mb-5 rounded-lg bg-red-50 p-3 text-sm text-red-700">{serverError}</p>}<form onSubmit={handleSubmit(onSubmit)} className="space-y-5"><FormField {...register("title")} label="Título" placeholder="Ex.: Buraco na rua principal" required error={errors.title?.message} hint="Resuma o problema em poucas palavras." /><label className="block text-sm font-medium text-slate-700">Categoria<span className="ml-1 text-red-500" aria-hidden="true">*</span><select {...register("categoryId")} disabled={isCategoriesLoading || isCategoriesError} className={`mt-1 w-full rounded-lg border bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 ${errors.categoryId ? "border-red-400" : "border-slate-200"}`}><option value="">{isCategoriesLoading ? "Carregando categorias..." : isCategoriesError ? "Não foi possível carregar categorias" : "Selecione uma categoria"}</option>{categories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}</select>{errors.categoryId && <span role="alert" className="mt-1 block text-xs font-normal text-red-600">{errors.categoryId.message}</span>}</label><FormField {...register("description")} label="Descrição" placeholder="Explique o problema, o local e outras informações importantes..." required error={errors.description?.message} hint="Mínimo de 20 caracteres." rows={6} /><LocationPicker coordinates={coordinates} state={locationState} error={locationError} onRequest={requestLocation} /><PhotoUploader files={photos} onChange={setPhotos} /><div className="flex flex-col-reverse gap-3 border-t pt-6 sm:flex-row sm:justify-end"><Button type="button" variant="outline" render={<Link to="/occurrences" />}>Cancelar</Button><Button type="submit" disabled={isSubmitting || isCategoriesLoading || isCategoriesError}>{isSubmitting ? "Enviando..." : <><Send className="size-4" aria-hidden="true" />Enviar ocorrência</>}</Button></div></form></div><div className="mt-5 flex items-start gap-2 text-xs text-slate-500"><CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-600" aria-hidden="true" /><p>Você poderá acompanhar o status da ocorrência pelo seu dashboard.</p></div></section>
}
