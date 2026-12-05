import { obtenerHoy } from './api'

function respuesta(cuerpo: unknown, ok = true) {
  return { ok, status: ok ? 200 : 500, json: async () => cuerpo } as Response
}

describe('obtenerHoy', () => {
  it('pide /hoy sin parámetros cuando no hay ubicación', async () => {
    const pedir = vi.fn().mockResolvedValue(respuesta({ fecha: '2026-12-02' }))

    await obtenerHoy(null, pedir)

    expect(pedir).toHaveBeenCalledWith('/hoy')
  })

  it('manda lat y lon cuando hay ubicación', async () => {
    const pedir = vi.fn().mockResolvedValue(respuesta({ fecha: '2026-12-02' }))

    await obtenerHoy({ latitud: -34.9, longitud: -56.16 }, pedir)

    expect(pedir).toHaveBeenCalledWith('/hoy?lat=-34.9&lon=-56.16')
  })

  it('devuelve el cuerpo de la respuesta', async () => {
    const pedir = vi.fn().mockResolvedValue(respuesta({ fecha: '2026-12-02' }))

    await expect(obtenerHoy(null, pedir)).resolves.toEqual({ fecha: '2026-12-02' })
  })

  it('falla con el código de estado si la API responde con error', async () => {
    const pedir = vi.fn().mockResolvedValue(respuesta({}, false))

    await expect(obtenerHoy(null, pedir)).rejects.toThrow('La API respondió 500')
  })
})
