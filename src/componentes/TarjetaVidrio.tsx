import type { ReactNode } from 'react'

type Props = { titulo: string; children: ReactNode }

export default function TarjetaVidrio({ titulo, children }: Props) {
  return (
    <section className="vidrio">
      <h2>{titulo}</h2>
      {children}
    </section>
  )
}
