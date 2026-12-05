import type { Hoy } from './tipos'

const CLAVE = 'panel.hoy'

type HoyGuardado = { hoy: Hoy; guardadoEn: Date }

export function guardarHoy(hoy: Hoy, guardadoEn: Date): void {
  localStorage.setItem(CLAVE, JSON.stringify({ hoy, guardadoEn: guardadoEn.toISOString() }))
}

export function leerHoyGuardado(): HoyGuardado | null {
  try {
    const { hoy, guardadoEn } = JSON.parse(localStorage.getItem(CLAVE) ?? 'null') ?? {}
    return hoy ? { hoy, guardadoEn: new Date(guardadoEn) } : null
  } catch {
    return null
  }
}
