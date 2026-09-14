import { LoaderCircle, MapPin, RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { Coordinates, LocationState } from "@/types/location"

type LocationPickerProps = { coordinates: Coordinates | null; state: LocationState; error: string | null; onRequest: () => void }

export default function LocationPicker({ coordinates, state, error, onRequest }: LocationPickerProps) {
  return <div className="rounded-lg border bg-slate-50 p-4"><div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"><div className="flex items-start gap-3"><MapPin className="mt-0.5 size-5 shrink-0 text-blue-600" aria-hidden="true" /><div><p className="text-sm font-medium text-slate-700">Localização</p><p className="mt-1 text-xs text-slate-500">Opcional · use sua localização atual para facilitar o atendimento.</p></div></div><Button type="button" variant="outline" size="sm" onClick={onRequest} disabled={state === "loading"}>{state === "loading" ? <><LoaderCircle className="size-4 animate-spin" aria-hidden="true" />Obtendo...</> : state === "success" ? <><RotateCcw className="size-4" aria-hidden="true" />Atualizar</> : "Usar localização atual"}</Button></div>{state === "success" && coordinates && <p className="mt-3 rounded-md bg-emerald-50 px-3 py-2 text-xs text-emerald-700">Localização obtida: {coordinates.latitude.toFixed(6)}, {coordinates.longitude.toFixed(6)}</p>}{error && <p role="alert" className="mt-3 rounded-md bg-red-50 px-3 py-2 text-xs text-red-700">{error}</p>}</div>
}
