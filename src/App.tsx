import PaletaDeTintas from './componentes/PaletaDeTintas'
import TarjetaVidrio from './componentes/TarjetaVidrio'

export default function App() {
  return (
    <>
      <div className="fondo" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
      <main>
        <h1>Entrenamiento</h1>
        <TarjetaVidrio titulo="Colores con significado">
          <PaletaDeTintas />
        </TarjetaVidrio>
      </main>
    </>
  )
}
