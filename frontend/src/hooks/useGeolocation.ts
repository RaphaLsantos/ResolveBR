import { useCallback, useState } from "react"
import type { Coordinates, LocationState } from "@/types/location"

type UseGeolocationResult = {
  coordinates: Coordinates | null
  state: LocationState
  error: string | null
  requestLocation: () => void
}

export function useGeolocation(): UseGeolocationResult {
  const [coordinates, setCoordinates] = useState<Coordinates | null>(null)
  const [state, setState] = useState<LocationState>("idle")
  const [error, setError] = useState<string | null>(null)

  const requestLocation = useCallback(() => {
    if (!navigator.geolocation) {
      setState("error")
      setError("Seu navegador não oferece suporte à geolocalização.")
      return
    }

    setState("loading")
    setError(null)
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setCoordinates({ latitude: position.coords.latitude, longitude: position.coords.longitude })
        setState("success")
      },
      (positionError) => {
        setState("error")
        setError(positionError.code === positionError.PERMISSION_DENIED ? "Permissão de localização negada. Autorize o acesso no navegador para continuar." : "Não foi possível obter sua localização. Tente novamente.")
      },
      { enableHighAccuracy: true, timeout: 10_000, maximumAge: 60_000 },
    )
  }, [])

  return { coordinates, state, error, requestLocation }
}
