import { pedirJson } from '../pedirJson'
import type { Hoy } from './tipos'

export type Ubicacion = { latitud: number; longitud: number }

export function obtenerHoy(ubicacion: Ubicacion | null, pedir: typeof fetch = fetch): Promise<Hoy> {
  return pedirJson(pedir, rutaDeHoy(ubicacion))
}

function rutaDeHoy(ubicacion: Ubicacion | null): string {
  if (!ubicacion) return '/hoy'
  return `/hoy?lat=${ubicacion.latitud}&lon=${ubicacion.longitud}`
}
