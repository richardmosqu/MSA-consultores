import type { Site } from '@/lib/site'
import { reveal } from '../motion/reveal'
import { deadlineItems } from './deadlines'

/** Próximos vencimientos (versión general). Se calcula en cada visita a partir de la fecha de hoy. */
export function TaxCalendar({
  site,
  count = 5,
  dark = false,
  className = '',
}: {
  site: Pick<Site, 'dict' | 'locale'>
  count?: number
  dark?: boolean
  className?: string
}) {
  const t = site.dict.tools
  const items = deadlineItems(site, count)
  const muted = dark ? 'text-white/60' : 'text-muted'
  return (
    <div className={`rounded-card p-5 sm:p-7 ${dark ? 'bg-white/[0.06] text-white ring-1 ring-white/10' : 'bg-white text-ink ring-1 ring-line'} ${className}`}>
      <div className="flex items-center justify-between gap-4">
        <p className="font-display text-xl leading-tight">{t.calendarTitle}</p>
        <span className="soft-pulse size-2 rounded-full bg-[#22c55e]" aria-hidden />
      </div>
      <ol className="mt-5 space-y-2">
        {items.map((d, i) => (
          <li
            key={d.key}
            {...reveal('left', i, 70)}
            className={`flex items-center gap-4 rounded-ui p-3 ${dark ? 'bg-white/[0.04]' : 'bg-surface'}`}
          >
            <time dateTime={d.date} className={`grid w-14 shrink-0 place-items-center rounded-ui py-2 text-center ${d.urgent ? 'bg-accent text-white' : dark ? 'bg-white/10' : 'bg-white ring-1 ring-line'}`}>
              <span className="font-display text-xl leading-none tabular-nums">{d.day}</span>
              <span className="mt-1 text-[0.65rem] font-semibold tracking-wide uppercase opacity-80">{d.month}</span>
            </time>
            <span className="min-w-0 flex-1">
              <span className="block text-sm leading-snug font-semibold">{d.title}</span>
              <span className={`mt-0.5 block text-xs ${muted}`}>{d.areaLabel}</span>
            </span>
            <span className={`shrink-0 text-xs font-semibold ${d.urgent ? 'text-accent' : muted}`}>{d.left}</span>
          </li>
        ))}
      </ol>
      <p className={`mt-4 text-xs leading-relaxed ${muted}`}>{t.calendarNote}</p>
    </div>
  )
}
