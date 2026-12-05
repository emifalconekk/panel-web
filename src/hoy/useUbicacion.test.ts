import { renderHook, waitFor } from '@testing-library/react'
import { useUbicacion } from './useUbicacion'

function simularGeolocalizacion(geolocation: Partial<Geolocation> | undefined) {
  Object.defineProperty(navigator, 'geolocation', { value: geolocation, configurable: true })
}

afterEach(() => simularGeolocalizacion(undefined))

describe('useUbicacion', () => {
  it('empieza sin resolver', () => {
    simularGeolocalizacion({ getCurrentPosition: () => {} })

    const { result } = renderHook(() => useUbicacion())

    expect(result.current).toEqual({ resuelta: false, ubicacion: null })
  })

  it('entrega las coordenadas del navegador', async () => {
    simularGeolocalizacion({
      getCurrentPosition: (aceptar) =>
        aceptar({ coords: { latitude: -34.9, longitude: -56.16 } } as GeolocationPosition),
    })

    const { result } = renderHook(() => useUbicacion())

    await waitFor(() =>
      expect(result.current).toEqual({
        resuelta: true,
        ubicacion: { latitud: -34.9, longitud: -56.16 },
      }),
    )
  })

  it('queda sin ubicación si el usuario no da permiso', async () => {
    simularGeolocalizacion({
      getCurrentPosition: (_aceptar, rechazar) => rechazar?.({} as GeolocationPositionError),
    })

    const { result } = renderHook(() => useUbicacion())

    await waitFor(() => expect(result.current).toEqual({ resuelta: true, ubicacion: null }))
  })

  it('queda sin ubicación si el navegador no tiene geolocalización', async () => {
    simularGeolocalizacion(undefined)

    const { result } = renderHook(() => useUbicacion())

    await waitFor(() => expect(result.current).toEqual({ resuelta: true, ubicacion: null }))
  })
})
