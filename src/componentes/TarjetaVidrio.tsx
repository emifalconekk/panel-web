import { useId } from 'react'
import type { ReactNode } from 'react'

type Props = { titulo: string; children: ReactNode }

export default function TarjetaVidrio({ titulo, children }: Props) {
  const idDelTitulo = useId()
  return (
    <section className="vidrio" aria-labelledby={idDelTitulo}>
      <h2 id={idDelTitulo}>{titulo}</h2>
      {children}
    </section>
  )
}
