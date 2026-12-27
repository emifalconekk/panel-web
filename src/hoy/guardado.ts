import type { Hoy } from './tipos'

const CLAVE = 'panel.hoy'

type HoyGuardado = { hoy: Hoy; guardadoEn: Date }

export function guardarHoy(hoy: Hoy, guardadoEn: Date): void {
  try {
    localStorage.setItem(CLAVE, JSON.stringify({ hoy, guardadoEn: guardadoEn.toISOString() }))
  } catch {
    // Sin lugar o en modo privado: solo se pierde la copia para usar sin conexión.
  }
}

export function leerHoyGuardado(): HoyGuardado | null {
  try {
    const { hoy, guardadoEn } = JSON.parse(localStorage.getItem(CLAVE) ?? 'null') ?? {}
    return hoy ? { hoy, guardadoEn: new Date(guardadoEn) } : null
  } catch {
    return null
  }
}
