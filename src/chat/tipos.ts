export type Chat = { id: string; titulo: string; subtitulo: string; fecha?: string }

type Propuesta = { id: string; texto: string }

export type Mensaje = { autor: 'yo' | 'ia'; texto: string; propuesta?: Propuesta }

export type Conversacion = {
  id: string
  modo: 'ajuste' | 'consulta' | 'general'
  mensajes: Mensaje[]
}

export type RespuestaDeChat = { respuesta: string; propuesta?: Propuesta }
