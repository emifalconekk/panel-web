import tokens from './tokens.css?raw'

describe('tokens de la guía visual', () => {
  it.each(['--tx', '--glass', '--acc', '--ok', '--warn', '--bad', '--gym', '--r'])(
    'define la variable %s',
    (variable) => {
      expect(tokens).toContain(`${variable}:`)
    },
  )

  it.each([
    'prefers-color-scheme:dark',
    'prefers-reduced-transparency:reduce',
    'prefers-contrast:more',
  ])('respeta la preferencia %s', (consulta) => {
    expect(tokens).toContain(consulta)
  })
})
