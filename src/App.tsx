import { useState } from 'react'
import PantallaChat from './chat/PantallaChat'
import BarraDePestanas, { type Pestana } from './componentes/BarraDePestanas'
import PantallaHoy from './hoy/PantallaHoy'

export default function App() {
  const [pestana, setPestana] = useState<Pestana>('Hoy')
  return (
    <>
      <div className="fondo" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
      <main>{pestana === 'Hoy' ? <PantallaHoy /> : <PantallaChat />}</main>
      <BarraDePestanas actual={pestana} onCambiar={setPestana} />
    </>
  )
}
