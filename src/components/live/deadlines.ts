import type { Site } from '@/lib/site'
import { daysLeftLabel, formatDeadlineDate, upcomingDeadlines } from '@/lib/tax-calendar'

/**
 * Próximos vencimientos listos para pintar (textos en el idioma del sitio).
 * Cada propuesta los presenta a su manera; ver TaxCalendar para la versión general.
 */
export function deadlineItems(site: Pick<Site, 'dict' | 'locale'>, count = 6) {
  const t = site.dict.tools
  return upcomingDeadlines(count).map((d) => ({
    key: `${d.key}-${d.date.toISOString().slice(0, 10)}`,
    kind: d.key,
    area: d.area,
    areaLabel: t.areas[d.area],
    title: t.deadlines[d.key],
    date: d.date.toISOString().slice(0, 10),
    day: formatDeadlineDate(d.date, site.locale, { day: 'numeric' }),
    month: formatDeadlineDate(d.date, site.locale, { month: 'short' }).replace('.', ''),
    weekday: formatDeadlineDate(d.date, site.locale, { weekday: 'short' }).replace('.', ''),
    full: formatDeadlineDate(d.date, site.locale, { day: 'numeric', month: 'long' }),
    daysLeft: d.daysLeft,
    left: daysLeftLabel(d.daysLeft, t),
    urgent: d.daysLeft <= 7,
  }))
}

export type DeadlineItem = ReturnType<typeof deadlineItems>[number]
