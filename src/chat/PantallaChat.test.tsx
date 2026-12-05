import { fireEvent, render, screen } from '@testing-library/react'
import PantallaChat from './PantallaChat'

function respuesta(cuerpo: unknown, ok = true) {
  return Promise.resolve({ ok, status: ok ? 200 : 503, json: async () => cuerpo } as Response)
}

const chats = [{ id: 'general', titulo: 'Chat general', subtitulo: 'Todo tu entrenamiento' }]

function simularApi() {
  vi.stubGlobal('fetch', (ruta: string) =>
    ruta === '/chats'
      ? respuesta(chats)
      : respuesta({
          id: 'general',
          modo: 'general',
          mensajes: [{ autor: 'ia', texto: 'Hola, ¿qué querés revisar?' }],
        }),
  )
}

afterEach(() => vi.unstubAllGlobals())

describe('PantallaChat', () => {
  it('muestra la lista de conversaciones', async () => {
    simularApi()

    render(<PantallaChat />)

    expect(await screen.findByText('Chat general')).toBeInTheDocument()
    expect(screen.getByText('Todo tu entrenamiento')).toBeInTheDocument()
  })

  it('abre una conversación y vuelve a la lista', async () => {
    simularApi()
    render(<PantallaChat />)

    fireEvent.click(await screen.findByRole('button', { name: /Chat general/ }))
    expect(await screen.findByText('Hola, ¿qué querés revisar?')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Volver' }))

    expect(await screen.findByText('Todo tu entrenamiento')).toBeInTheDocument()
  })

  it('avisa si no se pudo cargar la lista', async () => {
    vi.stubGlobal('fetch', () => respuesta({}, false))

    render(<PantallaChat />)

    expect(await screen.findByText('No se pudieron cargar las conversaciones.')).toBeInTheDocument()
  })
})
