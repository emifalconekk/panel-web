const TINTAS = [
  { nombre: 'Running', clase: 'tinta-running' },
  { nombre: 'Gimnasio', clase: 'tinta-gimnasio' },
  { nombre: 'Cumplido', clase: 'tinta-cumplido' },
  { nombre: 'Parcial', clase: 'tinta-parcial' },
  { nombre: 'Salteado', clase: 'tinta-salteado' },
]

export default function PaletaDeTintas() {
  return (
    <ul className="tintas">
      {TINTAS.map(({ nombre, clase }) => (
        <li key={nombre} className={`tinta ${clase}`}>
          {nombre}
        </li>
      ))}
    </ul>
  )
}
