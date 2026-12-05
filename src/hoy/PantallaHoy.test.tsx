import { render, screen } from '@testing-library/react'
import { hoyDeCalidad } from './ejemploDeHoy'
import PantallaHoy from './PantallaHoy'

function simularNavegador(geolocation: Partial<Geolocation>, fetchSimulado: typeof fetch) {
  Object.defineProperty(navigator, 'geolocation', { value: geolocation, configurable: true })
  vi.stubGlobal('fetch', fetchSimulado)
}

const respuestaDeHoy = () =>
  Promise.resolve({ ok: true, status: 200, json: async () => hoyDeCalidad } as Response)

afterEach(() => {
  vi.unstubAllGlobals()
  Object.defineProperty(navigator, 'geolocation', { value: undefined, configurable: true })
})

describe('PantallaHoy', () => {
  it('espera la ubicación y pide /hoy con lat y lon', async () => {
    const pedir = vi.fn(respuestaDeHoy)
    simularNavegador(
      {
        getCurrentPosition: (aceptar) =>
          aceptar({ coords: { latitude: -34.9, longitude: -56.16 } } as GeolocationPosition),
      },
      pedir,
    )

    render(<PantallaHoy />)

    expect(await screen.findByText('Series 6×800 m')).toBeInTheDocument()
    expect(pedir).toHaveBeenCalledTimes(1)
    expect(pedir).toHaveBeenCalledWith('/hoy?lat=-34.9&lon=-56.16')
  })

  it('pide /hoy sin ubicación si no hay permiso', async () => {
    const pedir = vi.fn(respuestaDeHoy)
    simularNavegador(
      { getCurrentPosition: (_aceptar, rechazar) => rechazar?.({} as GeolocationPositionError) },
      pedir,
    )

    render(<PantallaHoy />)

    expect(await screen.findByText('Series 6×800 m')).toBeInTheDocument()
    expect(pedir).toHaveBeenCalledWith('/hoy')
  })

  it('muestra "Cargando…" mientras llegan los datos', () => {
    simularNavegador({ getCurrentPosition: () => {} }, vi.fn(respuestaDeHoy))

    render(<PantallaHoy />)

    expect(screen.getByText('Cargando…')).toBeInTheDocument()
  })
})
