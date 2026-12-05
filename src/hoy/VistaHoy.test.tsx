import { fireEvent, render, screen, within } from '@testing-library/react'
import { hoyDeCalidad } from './ejemploDeHoy'
import type { Hoy } from './tipos'
import VistaHoy from './VistaHoy'

function mostrar(cambios: Partial<Hoy> = {}) {
  render(<VistaHoy hoy={{ ...hoyDeCalidad, ...cambios }} />)
}

describe('VistaHoy', () => {
  it('muestra la fecha larga debajo del título', () => {
    mostrar()
    expect(screen.getByRole('heading', { name: 'Hoy' })).toBeInTheDocument()
    expect(screen.getByText('Miércoles, 2 de diciembre')).toBeInTheDocument()
  })

  it('muestra el estado del cuerpo y deja un guion donde falta el dato', () => {
    mostrar()
    const estado = within(screen.getByRole('region', { name: 'Cómo estás' }))
    expect(estado.getByText('81')).toBeInTheDocument()
    expect(estado.getByText('58')).toBeInTheDocument()
    expect(estado.getByText('82')).toBeInTheDocument()
    expect(estado.getByText('—')).toBeInTheDocument()
  })

  it('muestra el veredicto con su razón', () => {
    mostrar()
    expect(screen.getByText('Dale, con un ajuste')).toBeInTheDocument()
    expect(screen.getByText('Ajusto el ritmo por calor.')).toBeInTheDocument()
  })

  it('muestra la sesión de running, el ajuste por calor y la peor hora', () => {
    mostrar()
    expect(screen.getByText('Series 6×800 m')).toBeInTheDocument()
    expect(
      screen.getByText('Ajuste aplicado: parte rápida a 3:54/km por el calor.'),
    ).toBeInTheDocument()
    expect(screen.getByText('26° a las 18 h')).toBeInTheDocument()
  })

  it('despliega los pasos de la sesión', () => {
    mostrar()
    expect(screen.getByText('Ver pasos')).toBeInTheDocument()
    expect(screen.getByText('6 × 800 m @ 3:50/km')).toBeInTheDocument()
  })

  it('no muestra la tarjeta de running si hoy no se corre', () => {
    mostrar({ sesion: null })
    expect(screen.queryByRole('region', { name: 'Running' })).not.toBeInTheDocument()
  })

  it('no muestra el ajuste ni el clima si la API no los trae', () => {
    mostrar({ clima: null, sesion: { ...hoyDeCalidad.sesion!, ajuste: undefined } })
    expect(screen.queryByText(/Ajuste aplicado/)).not.toBeInTheDocument()
    expect(screen.queryByText(/° a las/)).not.toBeInTheDocument()
  })

  it('muestra la rutina de gimnasio con sus ejercicios', () => {
    mostrar({ gimnasio: { rutina: 'Push', ejercicios: ['Press banca', 'Press militar'] } })
    const gimnasio = within(screen.getByRole('region', { name: 'Gimnasio' }))
    expect(gimnasio.getByText('Push')).toBeInTheDocument()
    expect(gimnasio.getByText('Press banca')).toBeInTheDocument()
  })

  it('muestra los siete días de la semana con su estado', () => {
    mostrar()
    const semana = within(screen.getByRole('region', { name: 'Esta semana' }))
    expect(semana.getAllByRole('listitem')).toHaveLength(7)
    expect(semana.getByLabelText('mié: running, pendiente')).toBeInTheDocument()
  })

  it('muestra a la vista el estado de los días que ya tienen uno', () => {
    mostrar()
    const semana = within(screen.getByRole('region', { name: 'Esta semana' }))
    expect(semana.getByText('pendiente')).toBeInTheDocument()
  })
})

describe('VistaHoy sin datos del reloj', () => {
  const sinDatos: Partial<Hoy> = {
    estado: {
      sueno: null, hrv: null, hrvRango: null, bateria: null, readiness: null, pasos: null,
    },
    veredicto: { nivel: 'sin_datos', titulo: 'Sin datos de hoy', razon: 'Tu reloj todavía no sincronizó.' },
  }

  it('explica qué hacer en vez de mostrar guiones', () => {
    render(<VistaHoy hoy={{ ...hoyDeCalidad, ...sinDatos }} onActualizar={() => {}} />)
    const estado = within(screen.getByRole('region', { name: 'Cómo estás' }))
    expect(estado.getByText(/Abrí Garmin Connect/)).toBeInTheDocument()
    expect(estado.queryByText('Sueño')).not.toBeInTheDocument()
  })

  it('el botón Actualizar avisa que hay que volver a pedir los datos', () => {
    const actualizar = vi.fn()
    render(<VistaHoy hoy={{ ...hoyDeCalidad, ...sinDatos }} onActualizar={actualizar} />)

    fireEvent.click(screen.getByRole('button', { name: 'Actualizar' }))

    expect(actualizar).toHaveBeenCalledTimes(1)
  })
})

describe('VistaHoy barras de métricas', () => {
  beforeEach(() => {
    render(<VistaHoy hoy={hoyDeCalidad} />)
  })

  it('Sueño, Batería y Readiness se miden sobre 100', () => {
    const barra = screen.getByRole('meter', { name: 'Sueño' })
    expect(barra).toHaveAttribute('aria-valuenow', '81')
    expect(barra).toHaveAttribute('aria-valuemax', '100')
  })

  it('la HRV se mide contra el techo de su rango normal', () => {
    const barra = screen.getByRole('meter', { name: 'HRV' })
    expect(barra).toHaveAttribute('aria-valuenow', '58')
    expect(barra).toHaveAttribute('aria-valuemax', '70')
  })

  it('no dibuja barra donde falta el dato', () => {
    expect(screen.queryByRole('meter', { name: 'Readiness' })).not.toBeInTheDocument()
  })
})
