import { useEffect, useState } from 'react'
import { obtenerHoy } from './api'
import { guardarHoy, leerHoyGuardado } from './guardado'
import type { Hoy } from './tipos'
import { useUbicacion } from './useUbicacion'

type EstadoDeHoy = {
  estado: 'cargando' | 'listo' | 'sin_conexion' | 'error'
  hoy: Hoy | null
  guardadoEn: Date | null
}

const CARGANDO: EstadoDeHoy = { estado: 'cargando', hoy: null, guardadoEn: null }

export function useHoy(): EstadoDeHoy & { recargar: () => void } {
  const { resuelta, ubicacion } = useUbicacion()
  const [intento, setIntento] = useState(0)
  const [estado, setEstado] = useState(CARGANDO)

  useEffect(() => {
    if (!resuelta) return
    let vigente = true
    obtenerHoy(ubicacion)
      .then((hoy) => {
        guardarHoy(hoy, new Date())
        if (vigente) setEstado({ estado: 'listo', hoy, guardadoEn: null })
      })
      .catch(() => {
        if (vigente) setEstado(estadoSinConexion())
      })
    return () => {
      vigente = false
    }
  }, [resuelta, ubicacion, intento])

  function recargar() {
    setEstado(CARGANDO)
    setIntento((anterior) => anterior + 1)
  }

  return { ...estado, recargar }
}

function estadoSinConexion(): EstadoDeHoy {
  const guardado = leerHoyGuardado()
  if (!guardado) return { estado: 'error', hoy: null, guardadoEn: null }
  return { estado: 'sin_conexion', hoy: guardado.hoy, guardadoEn: guardado.guardadoEn }
}
