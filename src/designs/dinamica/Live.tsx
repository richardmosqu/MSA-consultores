'use client'

// Widgets "en vivo" de la propuesta D con aspecto de app financiera: estado de la oficina, reloj de
// Panamá y calculadoras (ITBMS y décimo tercer mes) sobre los hooks compartidos.
import Link from 'next/link'
import { useId, useSyncExternalStore } from 'react'
import { Icon } from '@/components/Icon'
import { useOfficeStatus } from '@/components/live/OfficeStatus'
import { ITBMS_RATES, formatMoney, useItbms, useXiii, type ItbmsRate } from '@/components/live/useCalculators'
import type { Dictionary } from '@/i18n'

type T = Dictionary['tools']

// Reloj compartido (cada 30 s). En el servidor no se pinta la hora.
const subscribe = (cb: () => void) => {
  const id = window.setInterval(cb, 30_000)
  return () => window.clearInterval(id)
}
const getMinute = () => Math.floor(Date.now() / 60_000)
const getServerMinute = () => -1

function usePanamaTime(locale: string) {
  const minute = useSyncExternalStore(subscribe, getMinute, getServerMinute)
  if (minute < 0) return null
  return new Intl.DateTimeFormat(locale, { hour: 'numeric', minute: '2-digit', timeZone: 'America/Panama' }).format(minute * 60_000)
}

function Dot({ open }: { open: boolean | null }) {
  return (
    <span className="relative flex size-2 shrink-0" aria-hidden>
      {open && <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#4ade80] opacity-60 motion-reduce:hidden" />}
      <span className={`relative inline-flex size-2 rounded-full ${open === false ? 'bg-[#fbbf24]' : 'bg-[#4ade80]'}`} />
    </span>
  )
}

/** Chip "Abierto ahora · Cierra a las 5:00 p. m." para portadas oscuras. */
export function OfficeChip({ t, locale, tone = 'glass' }: { t: T; locale: string; tone?: 'glass' | 'pop' | 'line' }) {
  const s = useOfficeStatus(t, locale)
  const cls = tone === 'glass' ? 'is-glass' : tone === 'line' ? 'is-line' : ''
  return (
    <span className={`dn-chip ${cls}`}>
      <Dot open={s.open} />
      <span>
        {s.label}
        {s.detail && <span className="opacity-70"> · {s.detail}</span>}
      </span>
    </span>
  )
}

/** Mosaico del estado de la oficina con la hora de Panamá. */
export function OfficeTile({
  t,
  locale,
  title,
  hours,
  link,
  linkLabel,
  className = '',
}: {
  t: T
  locale: string
  title: string
  hours?: string | null
  link?: { href: string; external?: boolean }
  linkLabel?: string
  className?: string
}) {
  const s = useOfficeStatus(t, locale)
  const time = usePanamaTime(locale)
  const cta = link && linkLabel && (
    <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-pop">
      {linkLabel}
      <Icon name="arrowUpRight" className="size-4 transition group-hover:rotate-45" />
    </span>
  )
  const body = (
    <>
      <div className="flex items-center justify-between gap-3">
        <p className="text-xs font-semibold tracking-[0.14em] text-white/60 uppercase">{title}</p>
        <Icon name="clock" className="size-5 text-pop" />
      </div>
      <p className="mt-6 flex items-center gap-3" role="status">
        <Dot open={s.open} />
        <span className="font-display text-[2.1rem] leading-none font-bold uppercase">{s.label}</span>
      </p>
      {s.detail && <p className="mt-2 text-sm text-white/70">{s.detail}</p>}
      <div className="mt-auto pt-6">
        {time && (
          <p className="font-display text-5xl leading-none font-bold tabular-nums">
            {time}
            <span className="ml-2 align-middle font-sans text-xs font-semibold tracking-[0.14em] text-white/55 uppercase">PTY</span>
          </p>
        )}
        <p className="mt-3 text-xs leading-relaxed text-white/60">{hours || t.officeHours}</p>
        {cta}
      </div>
    </>
  )
  const cls = `dn-tile dn-dark group flex h-full min-h-[260px] flex-col bg-gradient-to-br from-[#1f3a9e] to-[#2c4fbf] p-6 text-white sm:p-7 ${className}`
  if (!link) return <div className={cls}>{body}</div>
  return link.external ? (
    <a href={link.href} target="_blank" rel="noopener noreferrer" className={`${cls} dn-lift`}>
      {body}
    </a>
  ) : (
    <Link href={link.href} className={`${cls} dn-lift`}>
      {body}
    </Link>
  )
}

const rateKeys = Object.keys(ITBMS_RATES) as ItbmsRate[]

/** Calculadora de ITBMS como mosaico blanco: monto grande, tarifa en chips, resultado en panel oscuro. */
export function ItbmsTile({ t, locale, rateLabel, className = '' }: { t: T; locale: string; rateLabel: string; className?: string }) {
  const c = useItbms()
  const id = useId()
  return (
    <div className={`dn-calc dn-tile flex h-full flex-col bg-white p-6 text-ink sm:p-8 ${className}`}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="font-display text-3xl leading-none font-bold uppercase">{t.itbmsTitle}</p>
          <p className="mt-2 text-sm text-muted">{t.itbmsIntro}</p>
        </div>
        <span className="grid size-11 shrink-0 place-items-center rounded-[14px] bg-pop text-ink">
          <Icon name="tax" className="size-5" />
        </span>
      </div>
      <div className="mt-6 grid flex-1 gap-5 md:grid-cols-[1.25fr_1fr]">
        <div>
          <label htmlFor={`${id}-amount`} className="text-[0.7rem] font-semibold tracking-[0.14em] text-muted uppercase">
            {t.amount}
          </label>
          <div className="dn-field mt-2 h-16 bg-surface ring-accent">
            <span className="font-display text-2xl font-bold text-muted">B/.</span>
            <input
              id={`${id}-amount`}
              inputMode="decimal"
              autoComplete="off"
              value={c.amount}
              onChange={(e) => c.setAmount(e.target.value)}
              className="font-display text-[2.2rem] leading-none font-bold tabular-nums"
            />
          </div>
          <fieldset className="mt-5">
            <legend className="text-[0.7rem] font-semibold tracking-[0.14em] text-muted uppercase">{rateLabel}</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {rateKeys.map((k) => (
                <label key={k} className="cursor-pointer">
                  <input type="radio" name={`${id}-rate`} value={k} checked={c.rate === k} onChange={() => c.setRate(k)} className="peer sr-only" />
                  <span className="inline-flex rounded-full px-3.5 py-2 text-xs font-semibold ring-1 ring-line transition peer-checked:bg-ink peer-checked:text-white peer-checked:ring-ink peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent hover:ring-ink">
                    {t.rates[k]}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
          <label className="mt-5 flex cursor-pointer items-center gap-3 text-sm text-muted">
            <input
              type="checkbox"
              role="switch"
              checked={c.includesTax}
              onChange={(e) => c.setIncludesTax(e.target.checked)}
              className="peer sr-only"
            />
            <span
              aria-hidden
              className="relative h-6 w-11 shrink-0 rounded-full bg-line transition peer-checked:bg-accent peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent after:absolute after:top-1 after:left-1 after:size-4 after:rounded-full after:bg-white after:shadow after:transition peer-checked:after:translate-x-5"
            />
            {t.includesTax}
          </label>
        </div>
        <dl className="flex flex-col justify-between gap-3 rounded-[18px] bg-ink p-5 text-white" aria-live="polite">
          <div className="flex items-baseline justify-between gap-3">
            <dt className="text-xs text-white/60">{t.base}</dt>
            <dd className="font-display text-xl font-bold tabular-nums">{formatMoney(c.base, locale)}</dd>
          </div>
          <div className="flex items-baseline justify-between gap-3">
            <dt className="text-xs text-white/60">
              {t.tax} {c.ratePct}%
            </dt>
            <dd className="font-display text-xl font-bold tabular-nums">{formatMoney(c.tax, locale)}</dd>
          </div>
          <div className="border-t border-white/15 pt-3">
            <dt className="text-[0.7rem] font-semibold tracking-[0.14em] text-pop uppercase">{t.total}</dt>
            <dd className="mt-1 font-display text-[2.3rem] leading-none font-bold text-pop tabular-nums">{formatMoney(c.total, locale)}</dd>
          </div>
        </dl>
      </div>
      <p className="mt-5 text-xs text-muted">{t.calcNote}</p>
    </div>
  )
}

/** Décimo tercer mes como mosaico azul hielo, con las tres partidas del año. */
export function XiiiTile({ t, locale, installmentsLabel, className = '' }: { t: T; locale: string; installmentsLabel: string; className?: string }) {
  const c = useXiii()
  const id = useId()
  const dates = [3, 7, 11].map((m) =>
    new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'short', timeZone: 'UTC' }).format(Date.UTC(2024, m, 15)).replace('.', ''),
  )
  return (
    <div className={`dn-calc dn-tile flex h-full flex-col bg-pop p-6 text-ink sm:p-7 ${className}`}>
      <div className="flex items-start justify-between gap-3">
        <p className="font-display text-3xl leading-none font-bold uppercase">{t.xiiiTitle}</p>
        <Icon name="calendar" className="size-6" />
      </div>
      <label htmlFor={`${id}-salary`} className="mt-5 block text-[0.7rem] font-semibold tracking-[0.14em] text-ink/70 uppercase">
        {t.salary}
      </label>
      <div className="dn-field mt-2 h-14 bg-white/70 ring-ink">
        <span className="font-display text-xl font-bold text-ink/50">B/.</span>
        <input
          id={`${id}-salary`}
          inputMode="decimal"
          autoComplete="off"
          value={c.salary}
          onChange={(e) => c.setSalary(e.target.value)}
          className="font-display text-3xl leading-none font-bold tabular-nums"
        />
      </div>
      <dl className="mt-5 grid grid-cols-2 gap-3" aria-live="polite">
        <div>
          <dt className="text-xs text-ink/70">{t.perInstallment}</dt>
          <dd className="mt-1 font-display text-[1.75rem] leading-none font-bold tabular-nums">{formatMoney(c.perInstallment, locale)}</dd>
        </div>
        <div>
          <dt className="text-xs text-ink/70">{t.perYear}</dt>
          <dd className="mt-1 font-display text-[1.75rem] leading-none font-bold tabular-nums">{formatMoney(c.perYear, locale)}</dd>
        </div>
      </dl>
      <div className="mt-auto pt-5">
        <p className="text-[0.7rem] font-semibold tracking-[0.14em] text-ink/70 uppercase">{installmentsLabel}</p>
        <p className="mt-2 flex flex-wrap gap-1.5">
          {dates.map((d) => (
            <span key={d} className="rounded-full bg-ink px-3 py-1 text-xs font-semibold text-pop">
              {d}
            </span>
          ))}
        </p>
        <p className="mt-3 text-xs text-ink/70">{t.xiiiNote}</p>
      </div>
    </div>
  )
}
