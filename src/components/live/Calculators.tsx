'use client'

import { useState } from 'react'
import type { Dictionary } from '@/i18n'
import { ITBMS_RATES, formatMoney, useItbms, useXiii, type ItbmsRate } from './useCalculators'

type T = Dictionary['tools']

/**
 * Calculadoras (versión general, con los tokens de diseño: cada propuesta las ve con su estilo).
 * `only` limita a una; sin él, muestra pestañas ITBMS / décimo tercer mes.
 */
export function Calculators({
  t,
  locale,
  only,
  dark = false,
  className = '',
}: {
  t: T
  locale: string
  only?: 'itbms' | 'xiii'
  dark?: boolean
  className?: string
}) {
  const [tab, setTab] = useState<'itbms' | 'xiii'>(only ?? 'itbms')
  const panel = dark ? 'bg-white/[0.06] text-white ring-1 ring-white/10' : 'bg-white text-ink ring-1 ring-line'
  return (
    <div className={`calc rounded-card p-5 sm:p-7 ${panel} ${className}`}>
      {!only && (
        <div role="tablist" aria-label={t.label} className={`mb-6 inline-flex rounded-dot p-1 ${dark ? 'bg-white/10' : 'bg-surface'}`}>
          {(['itbms', 'xiii'] as const).map((k) => (
            <button
              key={k}
              role="tab"
              type="button"
              aria-selected={tab === k}
              onClick={() => setTab(k)}
              className={`rounded-dot px-4 py-2 text-xs font-semibold transition ${
                tab === k ? (dark ? 'bg-white text-ink' : 'bg-ink text-white') : 'opacity-70 hover:opacity-100'
              }`}
            >
              {k === 'itbms' ? t.itbmsTitle : t.xiiiTitle}
            </button>
          ))}
        </div>
      )}
      {tab === 'itbms' ? <ItbmsCalc t={t} locale={locale} dark={dark} /> : <XiiiCalc t={t} locale={locale} dark={dark} />}
      <p className={`mt-5 text-xs ${dark ? 'text-white/50' : 'text-muted'}`}>{t.calcNote}</p>
    </div>
  )
}

const fieldCls = (dark: boolean) =>
  `mt-2 flex h-12 items-center gap-2 rounded-ui px-4 ring-1 focus-within:ring-2 focus-within:ring-accent ${
    dark ? 'bg-white/[0.06] ring-white/15' : 'bg-surface ring-line'
  }`

export function ItbmsCalc({ t, locale, dark = false }: { t: T; locale: string; dark?: boolean }) {
  const c = useItbms()
  const muted = dark ? 'text-white/60' : 'text-muted'
  return (
    <div>
      <p className="font-display text-xl leading-tight">{t.itbmsTitle}</p>
      <p className={`mt-1 text-sm ${muted}`}>{t.itbmsIntro}</p>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <label className="block text-xs font-semibold tracking-wide uppercase">
          <span className={muted}>{t.amount}</span>
          <span className={fieldCls(dark)}>
            <span className={muted}>B/.</span>
            <input
              inputMode="decimal"
              value={c.amount}
              onChange={(e) => c.setAmount(e.target.value)}
              className="w-full bg-transparent text-base font-semibold tracking-normal normal-case outline-none"
            />
          </span>
        </label>
        <label className="block text-xs font-semibold tracking-wide uppercase">
          <span className={muted}>{t.rate}</span>
          <span className={fieldCls(dark)}>
            <select
              value={c.rate}
              onChange={(e) => c.setRate(e.target.value as ItbmsRate)}
              className="w-full bg-transparent text-sm font-medium tracking-normal normal-case outline-none [&>option]:text-ink"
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
      <label className={`mt-4 flex items-center gap-2 text-sm ${muted}`}>
        <input type="checkbox" checked={c.includesTax} onChange={(e) => c.setIncludesTax(e.target.checked)} className="size-4 accent-[var(--color-accent)]" />
        {t.includesTax}
      </label>
      <dl className={`mt-6 grid grid-cols-3 gap-3 border-t pt-5 ${dark ? 'border-white/10' : 'border-line'}`}>
        <Result label={t.base} value={formatMoney(c.base, locale)} muted={muted} />
        <Result label={`${t.tax} ${c.ratePct}%`} value={formatMoney(c.tax, locale)} muted={muted} />
        <Result label={t.total} value={formatMoney(c.total, locale)} muted={muted} strong />
      </dl>
    </div>
  )
}

export function XiiiCalc({ t, locale, dark = false }: { t: T; locale: string; dark?: boolean }) {
  const c = useXiii()
  const muted = dark ? 'text-white/60' : 'text-muted'
  return (
    <div>
      <p className="font-display text-xl leading-tight">{t.xiiiTitle}</p>
      <p className={`mt-1 text-sm ${muted}`}>{t.xiiiIntro}</p>
      <label className="mt-5 block text-xs font-semibold tracking-wide uppercase">
        <span className={muted}>{t.salary}</span>
        <span className={fieldCls(dark)}>
          <span className={muted}>B/.</span>
          <input
            inputMode="decimal"
            value={c.salary}
            onChange={(e) => c.setSalary(e.target.value)}
            className="w-full bg-transparent text-base font-semibold tracking-normal normal-case outline-none"
          />
        </span>
      </label>
      <dl className={`mt-6 grid grid-cols-2 gap-3 border-t pt-5 ${dark ? 'border-white/10' : 'border-line'}`}>
        <Result label={t.perInstallment} value={formatMoney(c.perInstallment, locale)} muted={muted} strong />
        <Result label={t.perYear} value={formatMoney(c.perYear, locale)} muted={muted} />
      </dl>
      <p className={`mt-3 text-xs ${muted}`}>{t.xiiiNote}</p>
    </div>
  )
}

function Result({ label, value, muted, strong = false }: { label: string; value: string; muted: string; strong?: boolean }) {
  return (
    <div>
      <dt className={`text-[0.7rem] font-semibold tracking-wide uppercase ${muted}`}>{label}</dt>
      <dd className={`mt-1 font-display tabular-nums ${strong ? 'text-xl text-accent sm:text-2xl' : 'text-lg'}`}>{value}</dd>
    </div>
  )
}
