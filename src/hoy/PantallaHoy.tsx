import { useEffect, useState } from 'react'
import { obtenerHoy } from './api'
import type { Hoy } from './tipos'
import { useUbicacion } from './useUbicacion'
import VistaHoy from './VistaHoy'

export default function PantallaHoy() {
  const { resuelta, ubicacion } = useUbicacion()
  const [hoy, setHoy] = useState<Hoy | null>(null)

  useEffect(() => {
    if (!resuelta) return
    obtenerHoy(ubicacion).then(setHoy)
  }, [resuelta, ubicacion])

  return hoy ? <VistaHoy hoy={hoy} /> : <p>Cargando…</p>
}
