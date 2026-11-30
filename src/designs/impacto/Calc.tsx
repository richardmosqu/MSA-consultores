'use client'

// Calculadoras con la identidad de Impacto: panel azul noche, pestañas en mayúsculas y resultado en grande.
import { useId, useState } from 'react'
import type { Dictionary } from '@/i18n'
import { ITBMS_RATES, formatMoney, useItbms, useXiii, type ItbmsRate } from '@/components/live/useCalculators'

type T = Dictionary['tools']

const field =
  'mt-2 flex h-12 items-center gap-2 bg-white/[0.06] px-4 ring-1 ring-white/15 transition focus-within:ring-2 focus-within:ring-[#1aa3ff]'
const lbl = 'block text-[0.62rem] font-extrabold tracking-[0.18em] text-white/60 uppercase'

export function ImpactoCalc({ t, locale, only }: { t: T; locale: string; only?: 'itbms' | 'xiii' }) {
  const [tab, setTab] = useState<'itbms' | 'xiii'>(only ?? 'itbms')
  const id = useId()
  return (
    <div className="imp-dark on-dark relative isolate flex h-full flex-col overflow-hidden bg-ink p-5 text-white sm:p-8">
      {!only && (
        <div role="tablist" aria-label={t.label} className="mb-7 grid grid-cols-2 border-b border-white/15">
          {(['itbms', 'xiii'] as const).map((k) => (
            <button
              key={k}
              id={`${id}-tab-${k}`}
              role="tab"
              type="button"
              aria-selected={tab === k}
              aria-controls={`${id}-panel`}
              onClick={() => setTab(k)}
              className={`relative -mb-px px-1 pb-3.5 text-left text-[0.66rem] font-extrabold tracking-[0.16em] uppercase transition ${
                tab === k ? 'text-white' : 'text-white/45 hover:text-white/80'
              }`}
            >
              {k === 'itbms' ? t.itbmsTitle : t.xiiiTitle}
              <span
                aria-hidden
                className={`absolute inset-x-0 bottom-0 h-[3px] origin-left bg-accent transition duration-300 ${tab === k ? 'scale-x-100' : 'scale-x-0'}`}
              />
            </button>
          ))}
        </div>
      )}
      <div id={`${id}-panel`} role={only ? undefined : 'tabpanel'} aria-labelledby={only ? undefined : `${id}-tab-${tab}`} className="flex-1">
        {tab === 'itbms' ? <Itbms t={t} locale={locale} /> : <Xiii t={t} locale={locale} />}
      </div>
      <p className="mt-6 text-xs leading-relaxed text-white/50">{t.calcNote}</p>
    </div>
  )
}

function Itbms({ t, locale }: { t: T; locale: string }) {
  const c = useItbms()
  return (
    <div>
      <p className="imp-display text-xl leading-tight sm:text-2xl">{t.itbmsTitle}</p>
      <p className="mt-2 text-sm text-white/65">{t.itbmsIntro}</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <label className={lbl}>
          {t.amount}
          <span className={field}>
            <span className="text-white/50">B/.</span>
            <input
              inputMode="decimal"
              value={c.amount}
              onChange={(e) => c.setAmount(e.target.value)}
              className="w-full bg-transparent text-base font-bold tracking-normal text-white normal-case outline-none"
            />
          </span>
        </label>
        <label className={lbl}>
          {t.rate}
          <span className={field}>
            <select
              value={c.rate}
              onChange={(e) => c.setRate(e.target.value as ItbmsRate)}
              className="w-full bg-transparent text-sm font-semibold tracking-normal text-white normal-case outline-none [&>option]:text-ink"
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
      <label className="mt-4 flex items-center gap-2.5 text-sm text-white/70">
        <input
          type="checkbox"
          checked={c.includesTax}
          onChange={(e) => c.setIncludesTax(e.target.checked)}
          className="size-4 accent-[#1f5bff]"
        />
        {t.includesTax}
      </label>
      <dl className="mt-7 grid grid-cols-2 gap-x-4 gap-y-5 border-t border-white/15 pt-6">
        <div>
          <dt className={lbl}>{t.base}</dt>
          <dd className="mt-1.5 text-base font-bold tabular-nums">{formatMoney(c.base, locale)}</dd>
        </div>
        <div>
          <dt className={lbl}>
            {t.tax} {c.ratePct}%
          </dt>
          <dd className="mt-1.5 text-base font-bold tabular-nums">{formatMoney(c.tax, locale)}</dd>
        </div>
        <div className="col-span-2 bg-accent px-4 py-4">
          <dt className="text-[0.62rem] font-extrabold tracking-[0.18em] uppercase">{t.total}</dt>
          <dd className="imp-display mt-1 text-[1.9rem] tabular-nums sm:text-[2.3rem]" aria-live="polite">
            {formatMoney(c.total, locale)}
          </dd>
        </div>
      </dl>
    </div>
  )
}

function Xiii({ t, locale }: { t: T; locale: string }) {
  const c = useXiii()
  return (
    <div>
      <p className="imp-display text-xl leading-tight sm:text-2xl">{t.xiiiTitle}</p>
      <p className="mt-2 text-sm text-white/65">{t.xiiiIntro}</p>
      <label className={`${lbl} mt-6`}>
        {t.salary}
        <span className={field}>
          <span className="text-white/50">B/.</span>
          <input
            inputMode="decimal"
            value={c.salary}
            onChange={(e) => c.setSalary(e.target.value)}
            className="w-full bg-transparent text-base font-bold tracking-normal text-white normal-case outline-none"
          />
        </span>
      </label>
      <dl className="mt-7 grid grid-cols-2 gap-x-4 gap-y-5 border-t border-white/15 pt-6">
        <div className="col-span-2 bg-accent px-4 py-4">
          <dt className="text-[0.62rem] font-extrabold tracking-[0.18em] uppercase">{t.perInstallment}</dt>
          <dd className="imp-display mt-1 text-[1.9rem] tabular-nums sm:text-[2.3rem]" aria-live="polite">
            {formatMoney(c.perInstallment, locale)}
          </dd>
        </div>
        <div className="col-span-2">
          <dt className={lbl}>{t.perYear}</dt>
          <dd className="mt-1.5 text-base font-bold tabular-nums">{formatMoney(c.perYear, locale)}</dd>
        </div>
      </dl>
      <p className="mt-4 text-xs text-white/55">{t.xiiiNote}</p>
    </div>
  )
}
