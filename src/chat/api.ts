import { pedirJson } from '../pedirJson'
import type { Chat, Conversacion, RespuestaDeChat } from './tipos'

export function listarChats(pedir: typeof fetch = fetch): Promise<Chat[]> {
  return pedirJson(pedir, '/chats')
}

export function obtenerChat(id: string, pedir: typeof fetch = fetch): Promise<Conversacion> {
  return pedirJson(pedir, `/chats/${id}`)
}

export function enviarMensaje(
  id: string,
  mensaje: string,
  pedir: typeof fetch = fetch,
): Promise<RespuestaDeChat> {
  return pedirJson(pedir, `/chats/${id}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ mensaje }),
  })
}

export async function aprobarPropuesta(id: string, pedir: typeof fetch = fetch): Promise<void> {
  await pedirJson(pedir, `/propuestas/${id}/aprobar`, { method: 'POST' })
}
