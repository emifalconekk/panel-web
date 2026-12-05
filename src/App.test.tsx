import { render, screen } from '@testing-library/react'
import App from './App'

afterEach(() => vi.unstubAllGlobals())

describe('App', () => {
  it('muestra la pantalla Hoy', () => {
    vi.stubGlobal('fetch', () => new Promise(() => {}))

    render(<App />)

    expect(screen.getByText('Cargando…')).toBeInTheDocument()
  })
})
