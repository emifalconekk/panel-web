import { render, screen } from '@testing-library/react'
import PaletaDeTintas from './PaletaDeTintas'

describe('PaletaDeTintas', () => {
  it('muestra las cinco tintas con su significado', () => {
    render(<PaletaDeTintas />)
    const nombres = screen.getAllByRole('listitem').map((item) => item.textContent)
    expect(nombres).toEqual(['Running', 'Gimnasio', 'Cumplido', 'Parcial', 'Salteado'])
  })
})
