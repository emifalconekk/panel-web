import { useEffect, useState } from 'react'
import type { Ubicacion } from './api'

type EstadoDeUbicacion = { resuelta: boolean; ubicacion: Ubicacion | null }

const SIN_RESOLVER: EstadoDeUbicacion = { resuelta: false, ubicacion: null }
const SIN_UBICACION: EstadoDeUbicacion = { resuelta: true, ubicacion: null }

export function useUbicacion(): EstadoDeUbicacion {
  const [estado, setEstado] = useState(() =>
    navigator.geolocation ? SIN_RESOLVER : SIN_UBICACION,
  )

  useEffect(() => {
    navigator.geolocation?.getCurrentPosition(
      ({ coords }) =>
        setEstado({
          resuelta: true,
          ubicacion: { latitud: coords.latitude, longitud: coords.longitude },
        }),
      () => setEstado(SIN_UBICACION),
    )
  }, [])

  return estado
}
