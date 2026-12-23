// Datos de RED1 en un solo lugar: contacto, horario, paquetes y consumo aproximado.
import { computed, reactive } from 'vue'

export const TELEFONO = { texto: '665 521 0758', href: 'tel:+526655210758' }
export const CORREO = 'soporte@red1.com.mx'
const WHATSAPP = '526647663103'

export const whatsapp = (mensaje) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensaje)}`

export const paquetes = [
  { nombre: 'Ilimitado 10', mbps: 10, precio: 450, para: 'Para navegar y estar en contacto con los tuyos.' },
  { nombre: 'Ilimitado 20', mbps: 20, precio: 650, para: 'Para una familia conectada al mismo tiempo.' },
  { nombre: 'Ilimitado 30', mbps: 30, precio: 750, para: 'Para videollamadas en alta resolución y casas con más gente.' },
]

// Consumo aproximado por actividad, en Mbps
export const actividades = [
  { id: 'clases', nombre: 'Videollamadas o clases en línea', mbps: 3 },
  { id: 'series', nombre: 'Series o películas en HD', mbps: 5 },
  { id: 'juegos', nombre: 'Videojuegos en línea', mbps: 3 },
  { id: 'celulares', nombre: 'Celulares navegando', mbps: 1 },
]

export const uso = reactive({ clases: 1, series: 1, juegos: 0, celulares: 3 })
export const totalMbps = computed(() => actividades.reduce((s, a) => s + uso[a.id] * a.mbps, 0))
export const indiceSugerido = computed(() => {
  const i = paquetes.findIndex((p) => totalMbps.value <= p.mbps)
  return i === -1 ? paquetes.length - 1 : i
})

// Horario por día (0 = domingo), en la hora de Baja California
const HORARIO = { 1: [9, 18], 2: [9, 18], 3: [9, 18], 4: [9, 18], 5: [9, 18], 6: [9, 14] }
const DIAS = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 }

export function estadoHorario(ahora = new Date()) {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat('en-US', { timeZone: 'America/Tijuana', weekday: 'short', hour: 'numeric', hourCycle: 'h23' })
      .formatToParts(ahora)
      .map((x) => [x.type, x.value])
  )
  const dia = DIAS[p.weekday]
  const hora = Number(p.hour)
  const hoy = HORARIO[dia]
  if (hoy && hora >= hoy[0] && hora < hoy[1]) return { abierto: true, texto: `Abierto ahora, cierra a las ${hoy[1]}:00` }
  if (hoy && hora < hoy[0]) return { abierto: false, texto: `Cerrado, abre hoy a las ${hoy[0]}:00` }
  const manana = HORARIO[(dia + 1) % 7]
  return { abierto: false, texto: manana ? `Cerrado, abre mañana a las ${manana[0]}:00` : 'Cerrado, abre el lunes a las 9:00' }
}
