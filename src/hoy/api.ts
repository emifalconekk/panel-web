import type { Hoy } from './tipos'

export type Ubicacion = { latitud: number; longitud: number }

export async function obtenerHoy(
  ubicacion: Ubicacion | null,
  pedir: typeof fetch = fetch,
): Promise<Hoy> {
  const respuesta = await pedir(rutaDeHoy(ubicacion))
  if (!respuesta.ok) throw new Error(`La API respondió ${respuesta.status}`)
  return respuesta.json()
}

function rutaDeHoy(ubicacion: Ubicacion | null): string {
  if (!ubicacion) return '/hoy'
  return `/hoy?lat=${ubicacion.latitud}&lon=${ubicacion.longitud}`
}
