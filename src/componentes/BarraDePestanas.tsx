export type Pestana = 'Hoy' | 'Chat'

const PESTANAS: Pestana[] = ['Hoy', 'Chat']

type Props = { actual: Pestana; onCambiar: (pestana: Pestana) => void }

export default function BarraDePestanas({ actual, onCambiar }: Props) {
  return (
    <nav className="barra-de-pestanas vidrio" aria-label="Secciones">
      {PESTANAS.map((pestana) => (
        <button
          key={pestana}
          type="button"
          aria-current={pestana === actual ? 'page' : undefined}
          onClick={() => onCambiar(pestana)}
        >
          {pestana}
        </button>
      ))}
    </nav>
  )
}
