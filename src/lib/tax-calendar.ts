// Calendario fiscal y laboral de referencia (Panamá). Se calcula a partir de la fecha de hoy, así
// que la lista siempre muestra lo próximo. Solo fechas de calendario conocidas; si el día no es hábil
// el plazo puede correrse (la interfaz lo aclara). MSA puede confirmar o ampliar la lista.

export type DeadlineKey = 'itbms' | 'rentaPN' | 'rentaPJ' | 'xiii' | 'estimada'
export type Deadline = { key: DeadlineKey; area: 'fiscal' | 'laboral'; date: Date; daysLeft: number }

const TZ = 'America/Panama'

/** Fecha de hoy en Panamá (a medianoche UTC, para contar días sin líos de zona horaria). */
export function todayInPanama(now = new Date()) {
  const [y, m, d] = new Intl.DateTimeFormat('en-CA', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit' })
    .format(now)
    .split('-')
    .map(Number)
  return new Date(Date.UTC(y, m - 1, d))
}

const day = (y: number, m: number, d: number) => new Date(Date.UTC(y, m, d))

/** Próximos vencimientos a partir de hoy, ordenados por fecha. */
export function upcomingDeadlines(count = 6, now = new Date()): Deadline[] {
  const today = todayInPanama(now)
  const y = today.getUTCFullYear()
  const items: Omit<Deadline, 'daysLeft'>[] = []

  for (const year of [y, y + 1]) {
    for (let m = 0; m < 12; m++) {
      // ITBMS: declaración y pago dentro de los primeros 15 días del mes siguiente.
      items.push({ key: 'itbms', area: 'fiscal', date: day(year, m, 15) })
    }
    items.push({ key: 'rentaPN', area: 'fiscal', date: day(year, 2, 15) })
    items.push({ key: 'rentaPJ', area: 'fiscal', date: day(year, 2, 31) })
    // Impuesto estimado: tres partidas.
    for (const [m, d] of [
      [5, 30],
      [8, 30],
      [11, 31],
    ]) {
      items.push({ key: 'estimada', area: 'fiscal', date: day(year, m, d) })
    }
    // Décimo tercer mes: 15 de abril, 15 de agosto y 15 de diciembre.
    for (const m of [3, 7, 11]) items.push({ key: 'xiii', area: 'laboral', date: day(year, m, 15) })
  }

  return items
    .filter((i) => i.date >= today)
    .sort((a, b) => a.date.getTime() - b.date.getTime() || a.key.localeCompare(b.key))
    .slice(0, count)
    .map((i) => ({ ...i, daysLeft: Math.round((i.date.getTime() - today.getTime()) / 86_400_000) }))
}

export function formatDeadlineDate(date: Date, locale: string, opts: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short' }) {
  return new Intl.DateTimeFormat(locale, { timeZone: 'UTC', ...opts }).format(date)
}

/** "Hoy", "Mañana", "En 12 días" (textos del diccionario). */
export function daysLeftLabel(n: number, t: { today: string; tomorrow: string; inDays: string }) {
  if (n <= 0) return t.today
  if (n === 1) return t.tomorrow
  return t.inDays.replace('{n}', String(n))
}

// ─── Horario de oficina (por confirmar con MSA: lunes a viernes, 8:00 a 17:00) ───
export const officeHours = { open: 8, close: 17, days: [1, 2, 3, 4, 5] }

export function officeStatus(now = new Date()) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: TZ,
    weekday: 'short',
    hour: 'numeric',
    minute: 'numeric',
    hour12: false,
  }).formatToParts(now)
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? ''
  const weekday = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'))
  const hour = Number(get('hour')) % 24 + Number(get('minute')) / 60
  const open = officeHours.days.includes(weekday) && hour >= officeHours.open && hour < officeHours.close
  // Próxima apertura: hoy más tarde, o el siguiente día hábil.
  let nextDay = weekday
  let offset = 0
  if (!open) {
    if (!(officeHours.days.includes(weekday) && hour < officeHours.open)) {
      do {
        nextDay = (nextDay + 1) % 7
        offset++
      } while (!officeHours.days.includes(nextDay))
    }
  }
  return { open, weekday, nextOpenDay: nextDay, nextOpenOffset: offset }
}
