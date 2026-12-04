import { render, screen } from '@testing-library/react'
import App from './App'

describe('App', () => {
  it('muestra el título "Entrenamiento"', () => {
    render(<App />)
    expect(screen.getByRole('heading', { name: 'Entrenamiento' })).toBeInTheDocument()
  })
})
