'use client'

import { useSyncExternalStore } from 'react'
import type { Dictionary } from '@/i18n'
import { officeHours, officeStatus } from '@/lib/tax-calendar'

// Reloj compartido: se actualiza cada 30 s. En el servidor (y al hidratar) se muestra el horario fijo.
const subscribe = (cb: () => void) => {
  const id = window.setInterval(cb, 30_000)
  return () => window.clearInterval(id)
}
const getSnapshot = () => Math.floor(Date.now() / 60_000)
const getServerSnapshot = () => -1

const hourLabel = (h: number, locale: string) =>
  new Intl.DateTimeFormat(locale, { hour: 'numeric', minute: '2-digit', timeZone: 'UTC' }).format(Date.UTC(2024, 0, 1, h))

/** Devuelve el estado de la oficina en Panamá con textos listos ("Abierto ahora · Cierra a las 5:00 p. m."). */
export function useOfficeStatus(t: Dictionary['tools'], locale: string) {
  const minute = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
  if (minute < 0) return { ready: false as const, open: null, label: t.officeHours, detail: '' }
  const s = officeStatus(new Date(minute * 60_000))
  if (s.open) {
    return { ready: true as const, open: true, label: t.officeOpen, detail: t.closesAt.replace('{time}', hourLabel(officeHours.close, locale)) }
  }
  const when =
    s.nextOpenOffset === 0
      ? t.todayWord
      : s.nextOpenOffset === 1
        ? t.tomorrowWord
        : new Intl.DateTimeFormat(locale, { weekday: 'long', timeZone: 'UTC' }).format(Date.UTC(2024, 0, 7 + s.nextOpenDay))
  return {
    ready: true as const,
    open: false,
    label: t.officeClosed,
    detail: t.opensAt.replace('{when}', when).replace('{time}', hourLabel(officeHours.open, locale)),
  }
}

/** Indicador "Abierto ahora" con punto de estado. Estilo neutro: hereda color y tipografía. */
export function OfficeStatus({ t, locale, className = '' }: { t: Dictionary['tools']; locale: string; className?: string }) {
  const s = useOfficeStatus(t, locale)
  return (
    <span className={`office-status inline-flex items-center gap-2 ${className}`} data-open={s.open ?? undefined}>
      <span className="relative flex size-2">
        {s.open && <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#22c55e] opacity-60 motion-reduce:hidden" />}
        <span className={`relative inline-flex size-2 rounded-full ${s.open === false ? 'bg-[#f59e0b]' : 'bg-[#22c55e]'}`} />
      </span>
      <span>
        {s.label}
        {s.detail && <span className="opacity-70"> · {s.detail}</span>}
      </span>
    </span>
  )
}
