import TarjetaVidrio from '../componentes/TarjetaVidrio'
import { horaDeGuardado } from './formato'
import { useHoy } from './useHoy'
import VistaHoy from './VistaHoy'

export default function PantallaHoy() {
  const { estado, hoy, guardadoEn, recargar } = useHoy()

  if (estado === 'cargando') return <Esqueleto />
  if (!hoy) return <ErrorDeCarga onReintentar={recargar} />
  return (
    <>
      {estado === 'sin_conexion' && guardadoEn && <AvisoSinConexion guardadoEn={guardadoEn} />}
      <VistaHoy hoy={hoy} onActualizar={recargar} />
    </>
  )
}

function Esqueleto() {
  return (
    <div aria-busy="true">
      <p className="solo-lector">Cargando…</p>
      {[0, 1, 2].map((tarjeta) => (
        <div key={tarjeta} className="vidrio esqueleto" aria-hidden="true">
          <i />
          <i />
        </div>
      ))}
    </div>
  )
}

function AvisoSinConexion({ guardadoEn }: { guardadoEn: Date }) {
  return (
    <p className="vidrio aviso-conexion" role="status">
      Sin conexión · mostrando lo guardado a las {horaDeGuardado(guardadoEn)}.
    </p>
  )
}

function ErrorDeCarga({ onReintentar }: { onReintentar: () => void }) {
  return (
    <TarjetaVidrio titulo="Hoy">
      <p>No se pudo cargar Hoy.</p>
      <button type="button" className="boton" onClick={onReintentar}>
        Reintentar
      </button>
    </TarjetaVidrio>
  )
}
