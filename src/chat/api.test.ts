import { aprobarPropuesta, enviarMensaje, listarChats, obtenerChat } from './api'

function respuesta(cuerpo: unknown, ok = true) {
  return { ok, status: ok ? 200 : 503, json: async () => cuerpo } as Response
}

describe('cliente del chat', () => {
  it('lista las conversaciones', async () => {
    const chats = [{ id: 'general', titulo: 'Chat general', subtitulo: 'Todo tu entrenamiento' }]
    const pedir = vi.fn().mockResolvedValue(respuesta(chats))

    await expect(listarChats(pedir)).resolves.toEqual(chats)
    expect(pedir).toHaveBeenCalledWith('/chats')
  })

  it('trae una conversación por id', async () => {
    const chat = { id: 'general', modo: 'general', mensajes: [] }
    const pedir = vi.fn().mockResolvedValue(respuesta(chat))

    await expect(obtenerChat('general', pedir)).resolves.toEqual(chat)
    expect(pedir).toHaveBeenCalledWith('/chats/general')
  })

  it('manda un mensaje con POST y devuelve la respuesta de la IA', async () => {
    const pedir = vi.fn().mockResolvedValue(respuesta({ respuesta: 'Hola' }))

    await expect(enviarMensaje('general', 'hola', pedir)).resolves.toEqual({ respuesta: 'Hola' })
    expect(pedir).toHaveBeenCalledWith('/chats/general', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ mensaje: 'hola' }),
    })
  })

  it('aprueba una propuesta con POST', async () => {
    const pedir = vi.fn().mockResolvedValue(respuesta({}))

    await aprobarPropuesta('p1', pedir)

    expect(pedir).toHaveBeenCalledWith('/propuestas/p1/aprobar', { method: 'POST' })
  })

  it('falla con el código de estado si la API responde con error', async () => {
    const pedir = vi.fn().mockResolvedValue(respuesta({}, false))

    await expect(enviarMensaje('general', 'hola', pedir)).rejects.toThrow('La API respondió 503')
  })
})
