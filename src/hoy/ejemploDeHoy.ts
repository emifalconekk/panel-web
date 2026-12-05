import type { Hoy } from './tipos'

export const hoyDeCalidad: Hoy = {
  fecha: '2026-12-02',
  estado: {
    sueno: { puntaje: 81, segundos: 27000 },
    hrv: 58,
    hrvRango: [50, 70],
    bateria: 82,
    readiness: null,
    pasos: 3200,
  },
  veredicto: {
    nivel: 'ajuste',
    titulo: 'Dale, con un ajuste',
    razon: 'Ajusto el ritmo por calor.',
  },
  sesion: {
    titulo: 'Series 6×800 m',
    detalle: '@ 3:50/km · rec 2\' trote · ~9 km',
    pasos: ['Calentamiento 2 km @ 5:30/km', '6 × 800 m @ 3:50/km'],
    ajuste: { segundosPorKm: 4, ritmoOriginal: '3:50', ritmoAjustado: '3:54' },
  },
  gimnasio: null,
  semana: [
    { dia: 'lun', tipo: 'gimnasio', estado: null },
    { dia: 'mar', tipo: 'gimnasio', estado: null },
    { dia: 'mié', tipo: 'running', estado: 'pendiente' },
    { dia: 'jue', tipo: 'doble', estado: null },
    { dia: 'vie', tipo: 'gimnasio', estado: null },
    { dia: 'sáb', tipo: 'running', estado: null },
    { dia: 'dom', tipo: 'doble', estado: null },
  ],
  clima: {
    peorHora: { hora: '2026-12-02T18:00', temperatura: 24, sensacion: 26 },
    horas: [],
  },
}
