import { hoyDeCalidad } from './ejemploDeHoy'
import { guardarHoy, leerHoyGuardado } from './guardado'

beforeEach(() => localStorage.clear())

describe('hoy guardado', () => {
  it('no hay nada guardado al principio', () => {
    expect(leerHoyGuardado()).toBeNull()
  })

  it('devuelve lo último que se guardó con la hora en que se guardó', () => {
    const guardadoEn = new Date('2026-12-02T07:12:00')

    guardarHoy(hoyDeCalidad, guardadoEn)

    expect(leerHoyGuardado()).toEqual({ hoy: hoyDeCalidad, guardadoEn })
  })

  it('ignora un guardado que no se puede leer', () => {
    localStorage.setItem('panel.hoy', 'esto no es json')

    expect(leerHoyGuardado()).toBeNull()
  })
})
