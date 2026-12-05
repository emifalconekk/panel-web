import { useEffect, useState } from 'react'
import { aprobarPropuesta, enviarMensaje, obtenerChat } from './api'
import type { Chat, Conversacion, Mensaje } from './tipos'

type Props = { chat: Chat; onVolver: () => void }

export default function SesionDeChat({ chat, onVolver }: Props) {
  const [conversacion, setConversacion] = useState<Conversacion | null>(null)
  const [cargaFallida, setCargaFallida] = useState(false)
  const [texto, setTexto] = useState('')
  const [mensajeFallido, setMensajeFallido] = useState<string | null>(null)
  const [aprobadas, setAprobadas] = useState<string[]>([])
  const [aprobacionFallida, setAprobacionFallida] = useState(false)

  useEffect(() => {
    obtenerChat(chat.id).then(setConversacion, () => setCargaFallida(true))
  }, [chat.id])

  function agregar(mensaje: Mensaje) {
    setConversacion((actual) => actual && { ...actual, mensajes: [...actual.mensajes, mensaje] })
  }

  function pedirRespuesta(mensaje: string) {
    enviarMensaje(chat.id, mensaje).then(
      ({ respuesta, propuesta }) => agregar({ autor: 'ia', texto: respuesta, propuesta }),
      () => setMensajeFallido(mensaje),
    )
  }

  function enviar() {
    const mensaje = texto.trim()
    if (!mensaje) return
    agregar({ autor: 'yo', texto: mensaje })
    setTexto('')
    pedirRespuesta(mensaje)
  }

  function reintentar() {
    if (mensajeFallido === null) return
    setMensajeFallido(null)
    pedirRespuesta(mensajeFallido)
  }

  function aprobar(id: string) {
    setAprobacionFallida(false)
    aprobarPropuesta(id).then(
      () => setAprobadas((anteriores) => [...anteriores, id]),
      () => setAprobacionFallida(true),
    )
  }

  return (
    <section className="vidrio sesion-de-chat" aria-label={chat.titulo}>
      <header>
        <button type="button" className="boton" aria-label="Volver" onClick={onVolver}>
          ‹
        </button>
        <div>
          <h2>{chat.titulo}</h2>
          <p>{chat.subtitulo}</p>
        </div>
      </header>
      {conversacion?.modo === 'consulta' && (
        <p className="aviso-consulta">
          Modo consulta: esta sesión ya pasó. Podés preguntar, pero no se modifica ni se manda al
          reloj.
        </p>
      )}
      {cargaFallida && <p>No se pudo cargar la conversación.</p>}
      <ul className="mensajes">
        {conversacion?.mensajes.map((mensaje, posicion) => (
          <li key={posicion} className={`mensaje mensaje-${mensaje.autor}`}>
            <p>{mensaje.texto}</p>
            {mensaje.propuesta && (
              <Aprobacion
                aprobada={aprobadas.includes(mensaje.propuesta.id)}
                onAprobar={() => aprobar(mensaje.propuesta!.id)}
              />
            )}
          </li>
        ))}
      </ul>
      {aprobacionFallida && <p role="alert">No se pudo aprobar. Probá de nuevo.</p>}
      {mensajeFallido !== null && (
        <div role="alert" className="aviso-ia">
          <p>La IA no está disponible ahora. Probá de nuevo en unos minutos.</p>
          <button type="button" className="boton" onClick={reintentar}>
            Reintentar
          </button>
        </div>
      )}
      <form
        className="redactar"
        onSubmit={(evento) => {
          evento.preventDefault()
          enviar()
        }}
      >
        <input
          value={texto}
          placeholder="Escribí un mensaje"
          aria-label="Mensaje"
          onChange={(evento) => setTexto(evento.target.value)}
        />
        <button type="submit" className="boton boton-principal">
          Enviar
        </button>
      </form>
    </section>
  )
}

function Aprobacion({ aprobada, onAprobar }: { aprobada: boolean; onAprobar: () => void }) {
  if (aprobada) return <span className="tinta tinta-cumplido">Aprobada</span>
  return (
    <button type="button" className="boton boton-principal" onClick={onAprobar}>
      Aprobar
    </button>
  )
}
