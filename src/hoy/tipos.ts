type NivelDeVeredicto = 'go' | 'ajuste' | 'sin_running' | 'sin_datos'
type EstadoDeSesion = 'cumplida' | 'parcial' | 'salteada' | 'pendiente'
type TipoDeDia = 'running' | 'gimnasio' | 'doble'

export type Estado = {
  sueno: { puntaje: number | null; segundos: number | null } | null
  hrv: number | null
  hrvRango: [number | null, number | null] | null
  bateria: number | null
  readiness: number | null
  pasos: number | null
}

export type Ajuste = { segundosPorKm: number; ritmoOriginal: string; ritmoAjustado: string }

export type HoraDeClima = { hora: string; temperatura: number; sensacion: number }

export type Hoy = {
  fecha: string
  estado: Estado
  veredicto: { nivel: NivelDeVeredicto; titulo: string; razon: string }
  sesion: { titulo: string; detalle: string; pasos: string[]; ajuste?: Ajuste } | null
  gimnasio: { rutina: string; ejercicios: string[] } | null
  semana: { dia: string; tipo: TipoDeDia; estado: EstadoDeSesion | null }[]
  clima: { peorHora: HoraDeClima | null; horas: HoraDeClima[] } | null
}
