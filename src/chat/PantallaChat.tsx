import { useEffect, useState } from 'react'
import TarjetaVidrio from '../componentes/TarjetaVidrio'
import { listarChats } from './api'
import SesionDeChat from './SesionDeChat'
import type { Chat } from './tipos'

export default function PantallaChat() {
  const [chats, setChats] = useState<Chat[] | null>(null)
  const [cargaFallida, setCargaFallida] = useState(false)
  const [abierto, setAbierto] = useState<Chat | null>(null)

  useEffect(() => {
    listarChats().then(setChats, () => setCargaFallida(true))
  }, [])

  if (abierto) return <SesionDeChat chat={abierto} onVolver={() => setAbierto(null)} />
  return (
    <>
      <h1>Chat</h1>
      <TarjetaVidrio titulo="Conversaciones">
        {cargaFallida && <p>No se pudieron cargar las conversaciones.</p>}
        <ul className="lista-de-chats">
          {chats?.map((chat) => (
            <li key={chat.id}>
              <button type="button" onClick={() => setAbierto(chat)}>
                <strong>{chat.titulo}</strong>
                <span>{chat.subtitulo}</span>
              </button>
            </li>
          ))}
        </ul>
      </TarjetaVidrio>
    </>
  )
}
