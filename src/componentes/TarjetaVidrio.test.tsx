import { render, screen } from '@testing-library/react'
import TarjetaVidrio from './TarjetaVidrio'

describe('TarjetaVidrio', () => {
  it('muestra el título y el contenido', () => {
    render(<TarjetaVidrio titulo="Cómo estás">Dormiste bien</TarjetaVidrio>)
    expect(screen.getByRole('heading', { name: 'Cómo estás' })).toBeInTheDocument()
    expect(screen.getByText('Dormiste bien')).toBeInTheDocument()
  })
})
