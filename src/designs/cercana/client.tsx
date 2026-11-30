'use client'

// Interacciones de B · Cercana: carrusel sereno de testimonios y calculadoras con pestañas.
import { useId, useState, type KeyboardEvent, type ReactNode } from 'react'
import type { Dictionary } from '@/i18n'
import { Icon } from '@/components/Icon'
import { ITBMS_RATES, formatMoney, useItbms, useXiii, type ItbmsRate } from '@/components/live/useCalculators'

/* ───────────────────────── Testimonios ───────────────────────── */

export function QuoteSlider({
  slides,
  labels,
  label,
}: {
  slides: ReactNode[]
  labels: { prev: string; next: string; slideOf: string }
  label: string
}) {
  const [i, setI] = useState(0)
  const n = slides.length
  const go = (to: number) => setI(((to % n) + n) % n)
  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight') go(i + 1)
    if (e.key === 'ArrowLeft') go(i - 1)
  }
  return (
    <div role="region" aria-roledescription="carousel" aria-label={label} onKeyDown={onKey}>
      <div className="grid">
        {slides.map((s, k) => (
          <div
            key={k}
            role="group"
            aria-roledescription="slide"
            aria-label={labels.slideOf.replace('{i}', String(k + 1)).replace('{n}', String(n))}
            aria-hidden={k !== i}
            inert={k !== i}
            className={`[grid-area:1/1] transition duration-700 ease-out ${
              k === i ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-3 opacity-0'
            }`}
          >
            {s}
          </div>
        ))}
      </div>
      {n > 1 && (
        <div className="mt-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2" aria-hidden>
            {slides.map((_, k) => (
              <span
                key={k}
                className={`h-1.5 rounded-full transition-all duration-500 ${k === i ? 'w-8 bg-accent' : 'w-1.5 bg-ink/15'}`}
              />
            ))}
            <span className="ml-3 text-xs font-semibold text-muted tabular-nums">
              {String(i + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}
            </span>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => go(i - 1)}
              aria-label={labels.prev}
              className="grid size-12 place-items-center rounded-dot bg-white text-ink ring-1 ring-line transition hover:ring-accent"
            >
              <Icon name="arrow" className="size-4 rotate-180" />
            </button>
            <button
              type="button"
              onClick={() => go(i + 1)}
              aria-label={labels.next}
              className="grid size-12 place-items-center rounded-dot bg-ink text-white transition hover:bg-accent"
            >
              <Icon name="arrow" className="size-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

/* ───────────────────────── Calculadoras ───────────────────────── */

type T = Dictionary['tools']

export function CercanaCalcs({ t, locale, only }: { t: T; locale: string; only?: 'itbms' | 'xiii' }) {
  const [tab, setTab] = useState<'itbms' | 'xiii'>(only ?? 'itbms')
  const id = useId()
  const tabs = (['itbms', 'xiii'] as const).filter((k) => !only || k === only)
  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') setTab((v) => (v === 'itbms' ? 'xiii' : 'itbms'))
  }
  return (
    <div className="c-calc flex flex-col rounded-card bg-white p-5 text-ink sm:p-7">
      {tabs.length > 1 && (
        <div role="tablist" aria-label={t.label} onKeyDown={onKey} className="grid grid-cols-2 gap-1 rounded-dot bg-surface p-1">
          {tabs.map((k) => (
            <button
              key={k}
              id={`${id}-tab-${k}`}
              role="tab"
              type="button"
              aria-selected={tab === k}
              aria-controls={`${id}-panel`}
              tabIndex={tab === k ? 0 : -1}
              onClick={() => setTab(k)}
              className={`h-10 truncate rounded-dot px-3 text-xs font-semibold transition sm:text-[0.8rem] ${
                tab === k ? 'bg-white text-ink shadow-[0_4px_14px_-8px_rgba(12,26,71,0.45)]' : 'text-muted hover:text-ink'
              }`}
            >
              {k === 'itbms' ? t.itbmsTitle : t.xiiiTitle}
            </button>
          ))}
        </div>
      )}
      <div id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-tab-${tab}`} className="mt-6 flex flex-1 flex-col">
        {tab === 'itbms' ? <Itbms t={t} locale={locale} /> : <Xiii t={t} locale={locale} />}
      </div>
      <p className="mt-5 text-xs leading-relaxed text-muted">{t.calcNote}</p>
    </div>
  )
}

const field =
  'mt-2 flex h-12 items-center gap-2 rounded-ui bg-surface px-4 ring-1 ring-transparent transition focus-within:bg-white focus-within:ring-2 focus-within:ring-accent'
const fieldLabel = 'block text-[0.7rem] font-semibold tracking-[0.08em] text-muted uppercase'

function Itbms({ t, locale }: { t: T; locale: string }) {
  const c = useItbms()
  return (
    <div className="flex flex-1 flex-col">
      <p className="font-display text-xl leading-tight">{t.itbmsTitle}</p>
      <p className="mt-1 text-sm text-muted">{t.itbmsIntro}</p>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <label className={fieldLabel}>
          {t.amount}
          <span className={field}>
            <span className="text-sm text-muted">B/.</span>
            <input
              inputMode="decimal"
              value={c.amount}
              onChange={(e) => c.setAmount(e.target.value)}
              className="w-full bg-transparent text-base font-semibold tracking-normal text-ink normal-case outline-none"
            />
          </span>
        </label>
        <label className={fieldLabel}>
          {t.rate}
          <span className={field}>
            <select
              value={c.rate}
              onChange={(e) => c.setRate(e.target.value as ItbmsRate)}
              className="w-full bg-transparent text-sm font-medium tracking-normal text-ink normal-case outline-none"
            >
              {(Object.keys(ITBMS_RATES) as ItbmsRate[]).map((k) => (
                <option key={k} value={k}>
                  {t.rates[k]}
                </option>
              ))}
            </select>
          </span>
        </label>
      </div>
      <label className="mt-4 flex cursor-pointer items-center gap-3 text-sm text-muted">
        <input
          type="checkbox"
          checked={c.includesTax}
          onChange={(e) => c.setIncludesTax(e.target.checked)}
          className="peer sr-only"
        />
        <span
          aria-hidden
          className="relative h-6 w-10 shrink-0 rounded-full bg-line transition peer-checked:bg-accent peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent after:absolute after:top-1 after:left-1 after:size-4 after:rounded-full after:bg-white after:shadow after:transition peer-checked:after:translate-x-4"
        />
        {t.includesTax}
      </label>
      <div className="pt-6">
        <dl className="rounded-ui bg-accent-soft p-5">
          <div className="flex items-end justify-between gap-4">
            <dt className="text-xs font-semibold tracking-wide text-accent uppercase">{t.total}</dt>
            <dd className="font-display text-3xl leading-none text-ink tabular-nums sm:text-[2rem]">{formatMoney(c.total, locale)}</dd>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3 border-t border-accent/15 pt-4 text-sm">
            <div>
              <dt className="text-xs text-muted">{t.base}</dt>
              <dd className="mt-0.5 font-semibold tabular-nums">{formatMoney(c.base, locale)}</dd>
            </div>
            <div>
              <dt className="text-xs text-muted">
                {t.tax} {c.ratePct}%
              </dt>
              <dd className="mt-0.5 font-semibold tabular-nums">{formatMoney(c.tax, locale)}</dd>
            </div>
          </div>
        </dl>
      </div>
    </div>
  )
}

function Xiii({ t, locale }: { t: T; locale: string }) {
  const c = useXiii()
  const fmt = new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'short', timeZone: 'UTC' })
  const dates = [3, 7, 11].map((m) => fmt.format(Date.UTC(2026, m, 15)).replace('.', ''))
  return (
    <div className="flex flex-1 flex-col">
      <p className="font-display text-xl leading-tight">{t.xiiiTitle}</p>
      <p className="mt-1 text-sm text-muted">{t.xiiiIntro}</p>
      <label className={`${fieldLabel} mt-5`}>
        {t.salary}
        <span className={field}>
          <span className="text-sm text-muted">B/.</span>
          <input
            inputMode="decimal"
            value={c.salary}
            onChange={(e) => c.setSalary(e.target.value)}
            className="w-full bg-transparent text-base font-semibold tracking-normal text-ink normal-case outline-none"
          />
        </span>
      </label>
      <ul className="mt-4 grid grid-cols-3 gap-2">
        {dates.map((d) => (
          <li key={d} className="rounded-ui bg-surface px-3 py-2.5 text-center">
            <span className="block text-[0.65rem] font-semibold tracking-wide text-muted uppercase">{d}</span>
            <span className="mt-0.5 block text-sm font-semibold tabular-nums">{formatMoney(c.perInstallment, locale)}</span>
          </li>
        ))}
      </ul>
      <div className="pt-6">
        <dl className="rounded-ui bg-accent-soft p-5">
          <div className="flex items-end justify-between gap-4">
            <dt className="text-xs font-semibold tracking-wide text-accent uppercase">{t.perYear}</dt>
            <dd className="font-display text-3xl leading-none text-ink tabular-nums sm:text-[2rem]">{formatMoney(c.perYear, locale)}</dd>
          </div>
          <p className="mt-3 border-t border-accent/15 pt-3 text-xs text-muted">{t.xiiiNote}</p>
        </dl>
      </div>
    </div>
  )
}
