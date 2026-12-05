import { fireEvent, render, screen } from '@testing-library/react'
import { hoyDeCalidad } from './ejemploDeHoy'
import { guardarHoy } from './guardado'
import PantallaHoy from './PantallaHoy'

function simularNavegador(geolocation: Partial<Geolocation>, fetchSimulado: typeof fetch) {
  Object.defineProperty(navigator, 'geolocation', { value: geolocation, configurable: true })
  vi.stubGlobal('fetch', fetchSimulado)
}

const respuestaDeHoy = () =>
  Promise.resolve({ ok: true, status: 200, json: async () => hoyDeCalidad } as Response)

beforeEach(() => localStorage.clear())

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

describe('PantallaHoy sin conexión', () => {
  const sinPermiso = {
    getCurrentPosition: (_aceptar, rechazar) => rechazar?.({} as GeolocationPositionError),
  } satisfies Partial<Geolocation>
  const redCaida = () => Promise.reject(new TypeError('Failed to fetch'))

  it('avisa y muestra lo guardado con la hora en que se guardó', async () => {
    guardarHoy(hoyDeCalidad, new Date('2026-12-02T07:12:00'))
    simularNavegador(sinPermiso, redCaida)

    render(<PantallaHoy />)

    expect(
      await screen.findByText('Sin conexión · mostrando lo guardado a las 7:12.'),
    ).toBeInTheDocument()
    expect(screen.getByText('Series 6×800 m')).toBeInTheDocument()
  })

  it('sin nada guardado ofrece reintentar y se recupera cuando vuelve la conexión', async () => {
    const pedir = vi.fn().mockImplementationOnce(redCaida).mockImplementation(respuestaDeHoy)
    simularNavegador(sinPermiso, pedir)

    render(<PantallaHoy />)
    fireEvent.click(await screen.findByRole('button', { name: 'Reintentar' }))

    expect(await screen.findByText('Series 6×800 m')).toBeInTheDocument()
    expect(pedir).toHaveBeenCalledTimes(2)
  })

  it('explica que no se pudo cargar cuando no hay nada guardado', async () => {
    simularNavegador(sinPermiso, redCaida)

    render(<PantallaHoy />)

    expect(await screen.findByText('No se pudo cargar Hoy.')).toBeInTheDocument()
  })
})
