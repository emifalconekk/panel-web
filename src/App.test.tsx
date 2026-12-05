import { fireEvent, render, screen } from '@testing-library/react'
import App from './App'

afterEach(() => vi.unstubAllGlobals())

describe('App', () => {
  it('muestra la pantalla Hoy', () => {
    vi.stubGlobal('fetch', () => new Promise(() => {}))

    render(<App />)

    expect(screen.getByText('Cargando…')).toBeInTheDocument()
  })
})

describe('App con pestañas', () => {
  it('cambia entre Hoy y Chat con la barra de pestañas', async () => {
    vi.stubGlobal('fetch', (ruta: string) =>
      ruta === '/chats'
        ? Promise.resolve({ ok: true, status: 200, json: async () => [] } as Response)
        : new Promise(() => {}),
    )
    render(<App />)

    fireEvent.click(screen.getByRole('button', { name: 'Chat' }))

    expect(await screen.findByRole('heading', { name: 'Chat' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Chat' })).toHaveAttribute('aria-current', 'page')
  })
})
