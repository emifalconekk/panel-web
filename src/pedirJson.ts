export async function pedirJson<T>(
  pedir: typeof fetch,
  ...argumentos: Parameters<typeof fetch>
): Promise<T> {
  const respuesta = await pedir(...argumentos)
  if (!respuesta.ok) throw new Error(`La API respondió ${respuesta.status}`)
  return respuesta.json()
}
