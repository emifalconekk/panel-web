import type { Ajuste, HoraDeClima } from './tipos'

const DIAS = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado']
const MESES = [
  'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio',
  'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre',
]

export function fechaLarga(fechaIso: string): string {
  const [anio, mes, dia] = fechaIso.split('-').map(Number)
  const diaDeSemana = new Date(anio, mes - 1, dia).getDay()
  return `${DIAS[diaDeSemana]}, ${dia} de ${MESES[mes - 1]}`
}

export function textoDePeorHora(hora: HoraDeClima): string {
  const horaDelDia = Number(hora.hora.slice(11, 13))
  return `${Math.round(hora.sensacion)}° a las ${horaDelDia} h`
}

export function textoDeAjuste(ajuste: Ajuste): string {
  return `Ajuste aplicado: parte rápida a ${ajuste.ritmoAjustado}/km por el calor.`
}

export function horaDeGuardado(momento: Date): string {
  const minutos = String(momento.getMinutes()).padStart(2, '0')
  return `${momento.getHours()}:${minutos}`
}
