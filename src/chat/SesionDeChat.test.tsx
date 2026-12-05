import { fireEvent, render, screen } from '@testing-library/react'
import SesionDeChat from './SesionDeChat'
import type { Chat, Conversacion } from './tipos'

const chat: Chat = { id: 'sabado', titulo: 'Propuesta: running del sábado', subtitulo: 'Esperando tu okay' }

function respuesta(cuerpo: unknown, ok = true) {
  return Promise.resolve({ ok, status: ok ? 200 : 503, json: async () => cuerpo } as Response)
}

function simularApi(conversacion: Conversacion, alEnviar: () => Promise<Response>) {
  const pedir = vi.fn((ruta: string, opciones?: RequestInit) => {
    if (opciones?.method === 'POST' && ruta.startsWith('/propuestas')) return respuesta({})
    if (opciones?.method === 'POST') return alEnviar()
    return respuesta(conversacion)
  })
  vi.stubGlobal('fetch', pedir)
  return pedir
}

const conversacion: Conversacion = {
  id: 'sabado',
  modo: 'ajuste',
  mensajes: [{ autor: 'ia', texto: 'Te propongo pasar el running del sábado de 10 a 11 km.' }],
}

afterEach(() => vi.unstubAllGlobals())

function escribirYEnviar(texto: string) {
  fireEvent.change(screen.getByPlaceholderText('Escribí un mensaje'), { target: { value: texto } })
  fireEvent.click(screen.getByRole('button', { name: 'Enviar' }))
}

describe('SesionDeChat', () => {
  it('muestra el título, el subtítulo y los mensajes de la conversación', async () => {
    simularApi(conversacion, () => respuesta({}))

    render(<SesionDeChat chat={chat} onVolver={() => {}} />)

    expect(await screen.findByText(/Te propongo pasar el running/)).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Propuesta: running del sábado' })).toBeInTheDocument()
    expect(screen.getByText('Esperando tu okay')).toBeInTheDocument()
  })

  it('en modo consulta avisa que la sesión no se modifica', async () => {
    simularApi({ ...conversacion, modo: 'consulta' }, () => respuesta({}))

    render(<SesionDeChat chat={chat} onVolver={() => {}} />)

    expect(await screen.findByText(/Modo consulta: esta sesión ya pasó/)).toBeInTheDocument()
  })

  it('manda el mensaje, lo muestra y agrega la respuesta de la IA', async () => {
    const pedir = simularApi(conversacion, () => respuesta({ respuesta: 'Te lo replanteo.' }))
    render(<SesionDeChat chat={chat} onVolver={() => {}} />)
    await screen.findByText(/Te propongo pasar el running/)

    escribirYEnviar('prefiero no sumar km')

    expect(await screen.findByText('Te lo replanteo.')).toBeInTheDocument()
    expect(screen.getByText('prefiero no sumar km')).toBeInTheDocument()
    expect(pedir).toHaveBeenCalledWith('/chats/sabado', expect.objectContaining({ method: 'POST' }))
    expect(screen.getByPlaceholderText('Escribí un mensaje')).toHaveValue('')
  })

  it('no manda mensajes vacíos', async () => {
    const pedir = simularApi(conversacion, () => respuesta({ respuesta: 'x' }))
    render(<SesionDeChat chat={chat} onVolver={() => {}} />)
    await screen.findByText(/Te propongo pasar el running/)

    escribirYEnviar('   ')

    expect(pedir).toHaveBeenCalledTimes(1)
  })

  it('aprueba la propuesta y deja de ofrecer Aprobar', async () => {
    const pedir = simularApi(conversacion, () =>
      respuesta({ respuesta: 'Mantengo 10 km.', propuesta: { id: 'p1', texto: 'Sábado: 10 km' } }),
    )
    render(<SesionDeChat chat={chat} onVolver={() => {}} />)
    await screen.findByText(/Te propongo pasar el running/)
    escribirYEnviar('prefiero no sumar km')

    fireEvent.click(await screen.findByRole('button', { name: 'Aprobar' }))

    expect(await screen.findByText('Aprobada')).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Aprobar' })).not.toBeInTheDocument()
    expect(pedir).toHaveBeenCalledWith('/propuestas/p1/aprobar', { method: 'POST' })
  })

  it('si la IA falla avisa y Reintentar vuelve a mandar el mensaje', async () => {
    const alEnviar = vi
      .fn()
      .mockImplementationOnce(() => respuesta({}, false))
      .mockImplementation(() => respuesta({ respuesta: 'Ahora sí.' }))
    simularApi(conversacion, alEnviar)
    render(<SesionDeChat chat={chat} onVolver={() => {}} />)
    await screen.findByText(/Te propongo pasar el running/)
    escribirYEnviar('hola')

    expect(
      await screen.findByText('La IA no está disponible ahora. Probá de nuevo en unos minutos.'),
    ).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Reintentar' }))

    expect(await screen.findByText('Ahora sí.')).toBeInTheDocument()
    expect(alEnviar).toHaveBeenCalledTimes(2)
  })

  it('el botón de volver avisa para regresar a la lista', async () => {
    simularApi(conversacion, () => respuesta({}))
    const volver = vi.fn()
    render(<SesionDeChat chat={chat} onVolver={volver} />)
    await screen.findByText(/Te propongo pasar el running/)

    fireEvent.click(screen.getByRole('button', { name: 'Volver' }))

    expect(volver).toHaveBeenCalledTimes(1)
  })

  it('si no se puede aprobar avisa y deja el botón Aprobar', async () => {
    const pedir = vi.fn((ruta: string, opciones?: RequestInit) => {
      if (ruta.startsWith('/propuestas')) return respuesta({}, false)
      if (opciones?.method === 'POST')
        return respuesta({ respuesta: 'Mantengo 10 km.', propuesta: { id: 'p1', texto: 'x' } })
      return respuesta(conversacion)
    })
    vi.stubGlobal('fetch', pedir)
    render(<SesionDeChat chat={chat} onVolver={() => {}} />)
    await screen.findByText(/Te propongo pasar el running/)
    escribirYEnviar('hola')

    fireEvent.click(await screen.findByRole('button', { name: 'Aprobar' }))

    expect(await screen.findByText('No se pudo aprobar. Probá de nuevo.')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Aprobar' })).toBeInTheDocument()
  })

  it('si no se puede cargar la conversación lo dice', async () => {
    vi.stubGlobal('fetch', () => respuesta({}, false))

    render(<SesionDeChat chat={chat} onVolver={() => {}} />)

    expect(await screen.findByText('No se pudo cargar la conversación.')).toBeInTheDocument()
  })
})
