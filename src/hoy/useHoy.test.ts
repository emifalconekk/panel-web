import { act, renderHook, waitFor } from '@testing-library/react'
import { hoyDeCalidad } from './ejemploDeHoy'
import { guardarHoy } from './guardado'
import { useHoy } from './useHoy'

const respuestaCorrecta = () =>
  Promise.resolve({ ok: true, status: 200, json: async () => hoyDeCalidad } as Response)
const redCaida = () => Promise.reject(new TypeError('Failed to fetch'))

beforeEach(() => {
  localStorage.clear()
  Object.defineProperty(navigator, 'geolocation', { value: undefined, configurable: true })
})
afterEach(() => vi.unstubAllGlobals())

describe('useHoy', () => {
  it('empieza cargando', () => {
    vi.stubGlobal('fetch', () => new Promise(() => {}))

    const { result } = renderHook(() => useHoy())

    expect(result.current.estado).toBe('cargando')
  })

  it('queda listo con los datos de la API', async () => {
    vi.stubGlobal('fetch', respuestaCorrecta)

    const { result } = renderHook(() => useHoy())

    await waitFor(() => expect(result.current.estado).toBe('listo'))
    expect(result.current.hoy).toEqual(hoyDeCalidad)
  })

  it('muestra los datos aunque el celular no tenga lugar para guardarlos', async () => {
    vi.stubGlobal('fetch', respuestaCorrecta)
    const sinLugar = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new DOMException('sin lugar', 'QuotaExceededError')
    })

    const { result } = renderHook(() => useHoy())

    await waitFor(() => expect(result.current.estado).not.toBe('cargando'))
    sinLugar.mockRestore()
    expect(result.current.estado).toBe('listo')
  })

  it('guarda los datos para cuando no haya conexión', async () => {
    vi.stubGlobal('fetch', respuestaCorrecta)

    const primero = renderHook(() => useHoy())
    await waitFor(() => expect(primero.result.current.estado).toBe('listo'))
    vi.stubGlobal('fetch', redCaida)
    const segundo = renderHook(() => useHoy())

    await waitFor(() => expect(segundo.result.current.estado).toBe('sin_conexion'))
    expect(segundo.result.current.hoy).toEqual(hoyDeCalidad)
  })

  it('sin conexión muestra lo guardado y cuándo se guardó', async () => {
    const guardadoEn = new Date('2026-12-02T07:12:00')
    guardarHoy(hoyDeCalidad, guardadoEn)
    vi.stubGlobal('fetch', redCaida)

    const { result } = renderHook(() => useHoy())

    await waitFor(() => expect(result.current.estado).toBe('sin_conexion'))
    expect(result.current.guardadoEn).toEqual(guardadoEn)
  })

  it('con error y nada guardado queda en error', async () => {
    vi.stubGlobal('fetch', redCaida)

    const { result } = renderHook(() => useHoy())

    await waitFor(() => expect(result.current.estado).toBe('error'))
    expect(result.current.hoy).toBeNull()
  })

  it('recargar vuelve a cargar y se recupera cuando vuelve la conexión', async () => {
    vi.stubGlobal('fetch', redCaida)
    const { result } = renderHook(() => useHoy())
    await waitFor(() => expect(result.current.estado).toBe('error'))
    vi.stubGlobal('fetch', respuestaCorrecta)

    act(() => result.current.recargar())

    expect(result.current.estado).toBe('cargando')
    await waitFor(() => expect(result.current.estado).toBe('listo'))
  })
})
