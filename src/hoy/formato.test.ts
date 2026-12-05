import { fechaLarga, horaDeGuardado, textoDeAjuste, textoDePeorHora } from './formato'

describe('fechaLarga', () => {
  it('escribe el día de la semana, el día y el mes en español', () => {
    expect(fechaLarga('2026-12-02')).toBe('Miércoles, 2 de diciembre')
  })

  it('no corre el día por la zona horaria', () => {
    expect(fechaLarga('2026-01-01')).toBe('Jueves, 1 de enero')
  })
})

describe('textoDePeorHora', () => {
  const hora = { hora: '2026-12-02T18:00', temperatura: 24, sensacion: 25.6 }

  it('muestra la sensación redondeada y la hora', () => {
    expect(textoDePeorHora(hora)).toBe('26° a las 18 h')
  })

  it('no muestra ceros a la izquierda en la hora', () => {
    expect(textoDePeorHora({ ...hora, hora: '2026-12-02T07:00' })).toBe('26° a las 7 h')
  })
})

describe('textoDeAjuste', () => {
  it('explica el ritmo ajustado por calor', () => {
    const ajuste = { segundosPorKm: 4, ritmoOriginal: '3:50', ritmoAjustado: '3:54' }
    expect(textoDeAjuste(ajuste)).toBe('Ajuste aplicado: parte rápida a 3:54/km por el calor.')
  })
})

describe('horaDeGuardado', () => {
  it('muestra hora y minutos sin cero a la izquierda en la hora', () => {
    expect(horaDeGuardado(new Date('2026-12-02T07:12:00'))).toBe('7:12')
  })

  it('completa los minutos con cero', () => {
    expect(horaDeGuardado(new Date('2026-12-02T18:05:00'))).toBe('18:05')
  })
})
