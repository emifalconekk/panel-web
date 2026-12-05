import TarjetaVidrio from '../componentes/TarjetaVidrio'
import { fechaLarga, textoDeAjuste, textoDePeorHora } from './formato'
import type { Estado, Hoy } from './tipos'

type Props = { hoy: Hoy; onActualizar?: () => void }

export default function VistaHoy({ hoy, onActualizar }: Props) {
  return (
    <>
      <h1>Hoy</h1>
      <p className="fecha">{fechaLarga(hoy.fecha)}</p>
      {hoy.veredicto.nivel === 'sin_datos' ? (
        <SinSincronizar onActualizar={onActualizar} />
      ) : (
        <ComoEstas estado={hoy.estado} />
      )}
      <Veredicto veredicto={hoy.veredicto} />
      {hoy.sesion && <Running sesion={hoy.sesion} clima={hoy.clima} />}
      {hoy.gimnasio && <Gimnasio gimnasio={hoy.gimnasio} />}
      <Semana semana={hoy.semana} />
    </>
  )
}

function SinSincronizar({ onActualizar }: { onActualizar?: () => void }) {
  return (
    <TarjetaVidrio titulo="Cómo estás">
      <p>
        Todavía no llegaron los datos de esta noche. Abrí Garmin Connect para sincronizar el reloj
        y volvé.
      </p>
      {onActualizar && (
        <button type="button" className="boton" onClick={onActualizar}>
          Actualizar
        </button>
      )}
    </TarjetaVidrio>
  )
}

function ComoEstas({ estado }: { estado: Estado }) {
  const datos = [
    ['Sueño', estado.sueno?.puntaje, 100],
    ['HRV', estado.hrv, estado.hrvRango?.[1] ?? 100],
    ['Batería', estado.bateria, 100],
    ['Readiness', estado.readiness, 100],
  ] as const
  return (
    <TarjetaVidrio titulo="Cómo estás">
      <dl className="metricas">
        {datos.map(([nombre, valor, maximo]) => (
          <div key={nombre}>
            <dd>{valor ?? '—'}</dd>
            <dt>{nombre}</dt>
            {valor != null && <Barra nombre={nombre} valor={valor} maximo={maximo} />}
          </div>
        ))}
      </dl>
    </TarjetaVidrio>
  )
}

function Barra({ nombre, valor, maximo }: { nombre: string; valor: number; maximo: number }) {
  const porcentaje = Math.min(100, (valor / maximo) * 100)
  return (
    <div
      role="meter"
      aria-label={nombre}
      aria-valuemin={0}
      aria-valuemax={maximo}
      aria-valuenow={valor}
      className="barra"
    >
      <i style={{ width: `${porcentaje}%` }} />
    </div>
  )
}

function Veredicto({ veredicto }: { veredicto: Hoy['veredicto'] }) {
  return (
    <div className={`veredicto veredicto-${veredicto.nivel}`}>
      <strong>{veredicto.titulo}</strong>
      <p>{veredicto.razon}</p>
    </div>
  )
}

function Running({ sesion, clima }: { sesion: NonNullable<Hoy['sesion']>; clima: Hoy['clima'] }) {
  return (
    <TarjetaVidrio titulo="Running">
      <p className="sesion-titulo">{sesion.titulo}</p>
      <p className="sesion-detalle">{sesion.detalle}</p>
      <details>
        <summary>Ver pasos</summary>
        <ol>
          {sesion.pasos.map((paso) => (
            <li key={paso}>{paso}</li>
          ))}
        </ol>
      </details>
      {sesion.ajuste && <p className="aviso-ajuste">{textoDeAjuste(sesion.ajuste)}</p>}
      {clima?.peorHora && <p className="clima">{textoDePeorHora(clima.peorHora)}</p>}
    </TarjetaVidrio>
  )
}

function Gimnasio({ gimnasio }: { gimnasio: NonNullable<Hoy['gimnasio']> }) {
  return (
    <TarjetaVidrio titulo="Gimnasio">
      <p className="sesion-titulo">{gimnasio.rutina}</p>
      <ul>
        {gimnasio.ejercicios.map((ejercicio) => (
          <li key={ejercicio}>{ejercicio}</li>
        ))}
      </ul>
    </TarjetaVidrio>
  )
}

function Semana({ semana }: { semana: Hoy['semana'] }) {
  return (
    <TarjetaVidrio titulo="Esta semana">
      <ul className="semana">
        {semana.map(({ dia, tipo, estado }) => (
          <li key={dia} aria-label={`${dia}: ${tipo}${estado ? `, ${estado}` : ''}`}>
            <span className={`dia dia-${tipo}`}>{dia}</span>
            {estado && <small className={`estado estado-${estado}`}>{estado}</small>}
          </li>
        ))}
      </ul>
    </TarjetaVidrio>
  )
}
