'use client'

// Interacciones de C · Confianza: soluciones por etapa, calculadoras con estilo de terminal
// financiera y filtro de la biblioteca de publicaciones.
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { Icon } from '@/components/Icon'
import {
  ITBMS_RATES,
  formatMoney,
  useItbms,
  useXiii,
  type ItbmsRate,
} from '@/components/live/useCalculators'
import type { Dictionary } from '@/i18n'
import type { NeedBooking, NeedService } from '../NeedsExplorer'
import type { Need } from '../needs'

const serif = 'font-display font-semibold tracking-[-0.02em]'

/** Flechas del teclado para moverse entre pestañas (patrón ARIA de tabs). */
function useRovingTabs<T extends string>(
  ids: T[],
  active: T,
  setActive: (id: T) => void,
  vertical = false,
) {
  const refs = useRef<Record<string, HTMLButtonElement | null>>({})
  const onKeyDown = (e: KeyboardEvent) => {
    const i = ids.indexOf(active)
    const nextKeys = vertical ? ['ArrowDown', 'ArrowRight'] : ['ArrowRight', 'ArrowDown']
    const prevKeys = vertical ? ['ArrowUp', 'ArrowLeft'] : ['ArrowLeft', 'ArrowUp']
    let j = -1
    if (nextKeys.includes(e.key)) j = (i + 1) % ids.length
    else if (prevKeys.includes(e.key)) j = (i - 1 + ids.length) % ids.length
    else if (e.key === 'Home') j = 0
    else if (e.key === 'End') j = ids.length - 1
    if (j < 0) return
    e.preventDefault()
    setActive(ids[j])
    refs.current[ids[j]]?.focus()
  }
  return { refs, onKeyDown }
}

function SmartLink({
  link,
  className,
  children,
  track,
}: {
  link: NeedBooking
  className: string
  children: ReactNode
  track?: string
}) {
  return link.external ? (
    <a
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      data-track={track}
    >
      {children}
    </a>
  ) : (
    <Link href={link.href} className={className} data-track={track}>
      {children}
    </Link>
  )
}

// ─── Soluciones por etapa ──────────────────────────────────────────────────────────────────────
export function StageExplorer({
  needs,
  services,
  booking,
  labels,
}: {
  needs: Need[]
  services: Record<string, NeedService>
  booking: Record<string, NeedBooking> & { _default: NeedBooking }
  labels: { stage: string; recommended: string; bookWith: string }
}) {
  const uid = useId()
  const ids = needs.map((n) => n.id)
  const [active, setActive] = useState(ids[0])
  const { refs, onKeyDown } = useRovingTabs(ids, active, setActive, true)
  const index = Math.max(0, ids.indexOf(active))
  const need = needs[index]
  if (!need) return null
  const recommended = need.services.map((s) => services[s]).filter(Boolean)
  const link = booking[need.department] ?? booking._default
  const pad = (n: number) => String(n).padStart(2, '0')

  return (
    <div className="grid overflow-hidden rounded-card border border-line bg-white lg:grid-cols-[minmax(0,330px)_1fr]">
      <div
        role="tablist"
        aria-orientation="vertical"
        onKeyDown={onKeyDown}
        className="grid border-b border-line bg-surface sm:grid-cols-2 lg:block lg:border-r lg:border-b-0"
      >
        {needs.map((n, i) => {
          const on = n.id === need.id
          return (
            <button
              key={n.id}
              ref={(el) => {
                refs.current[n.id] = el
              }}
              id={`${uid}-tab-${n.id}`}
              role="tab"
              type="button"
              aria-selected={on}
              aria-controls={`${uid}-panel`}
              tabIndex={on ? 0 : -1}
              onClick={() => setActive(n.id)}
              className={`relative flex w-full items-start gap-4 border-line px-5 py-4 text-left transition sm:px-6 sm:py-5 [&:not(:last-child)]:border-b ${
                on ? 'bg-white text-ink' : 'text-ink/70 hover:bg-white/60 hover:text-ink'
              }`}
            >
              <span
                className={`absolute inset-y-0 left-0 w-[3px] transition ${on ? 'bg-accent' : 'bg-transparent'}`}
                aria-hidden
              />
              <span
                className={`mt-0.5 text-[0.68rem] font-semibold tracking-[0.1em] tabular-nums ${on ? 'text-accent' : 'text-muted'}`}
              >
                {pad(i + 1)}
              </span>
              <span className="text-[0.92rem] leading-snug font-semibold">{n.label}</span>
            </button>
          )
        })}
      </div>

      <div
        id={`${uid}-panel`}
        role="tabpanel"
        aria-labelledby={`${uid}-tab-${need.id}`}
        className="grid min-w-0 xl:grid-cols-[1.15fr_1fr]"
      >
        <div key={need.id} className="cz-fade-in flex flex-col p-6 sm:p-10">
          <div className="flex items-center gap-3 text-[0.68rem] font-semibold tracking-[0.12em] text-muted uppercase">
            {labels.stage} {pad(index + 1)} / {pad(needs.length)}
            <span className="relative h-px flex-1 bg-line">
              <span
                className="absolute inset-y-0 left-0 bg-accent transition-[width] duration-500"
                style={{ width: `${((index + 1) / needs.length) * 100}%` }}
              />
            </span>
          </div>
          <h3 className={`${serif} mt-6 text-[1.8rem] leading-tight text-ink sm:text-[2.2rem]`}>
            {need.title}
          </h3>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-muted sm:text-lg">
            {need.text}
          </p>
          <div className="mt-auto pt-8">
            <SmartLink link={link} className="btn-accent" track="booking-needs">
              <Icon name="calendar" className="size-4" />
              {labels.bookWith.replace('{name}', need.department)}
            </SmartLink>
          </div>
        </div>
        <div className="border-t border-line bg-surface/60 p-6 sm:p-10 xl:border-t-0 xl:border-l">
          <p className="text-[0.68rem] font-semibold tracking-[0.14em] text-muted uppercase">
            {labels.recommended}
          </p>
          <ul className="mt-4 divide-y divide-line border-y border-line">
            {recommended.map((s, i) => (
              <li key={s.slug}>
                <Link href={s.href} className="group flex items-center gap-4 py-4">
                  <span className="text-[0.68rem] font-semibold text-muted tabular-nums">
                    {pad(i + 1)}
                  </span>
                  <span className="grid size-10 shrink-0 place-items-center rounded-ui bg-white text-accent ring-1 ring-line transition group-hover:bg-accent group-hover:text-white group-hover:ring-accent">
                    <Icon name={s.icon} className="size-5" />
                  </span>
                  <span className="flex-1 font-medium text-ink group-hover:text-accent">
                    {s.title}
                  </span>
                  <Icon
                    name="arrow"
                    className="size-4 text-accent transition group-hover:translate-x-1"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

// ─── Calculadoras ──────────────────────────────────────────────────────────────────────────────
type T = Dictionary['tools']

function Field({
  label,
  prefix,
  children,
}: {
  label: string
  prefix?: string
  children: ReactNode
}) {
  return (
    <label className="block">
      <span className="text-[0.68rem] font-semibold tracking-[0.1em] text-muted uppercase">
        {label}
      </span>
      <span className="mt-2 flex h-12 items-center gap-2 rounded-ui border border-line bg-white px-3.5 transition focus-within:border-accent focus-within:ring-4 focus-within:ring-accent/10">
        {prefix && <span className="text-sm font-medium text-muted">{prefix}</span>}
        {children}
      </span>
    </label>
  )
}

function Ledger({ rows }: { rows: { label: string; value: string; total?: boolean }[] }) {
  return (
    <dl className="mt-6 rounded-card-sm border border-line bg-surface/70 px-4 py-2 text-sm">
      {rows.map((r) => (
        <div
          key={r.label}
          className={`flex items-baseline gap-3 py-2.5 ${r.total ? 'mt-1 border-t border-ink/80 pt-3' : ''}`}
        >
          <dt className={r.total ? 'font-semibold text-ink' : 'text-muted'}>{r.label}</dt>
          <span
            className="flex-1 translate-y-[-3px] border-b border-dotted border-[#c3ccdb]"
            aria-hidden
          />
          <dd
            className={`tabular-nums ${r.total ? `${serif} text-xl text-accent` : 'font-semibold text-ink'}`}
            aria-live="polite"
          >
            {r.value}
          </dd>
        </div>
      ))}
    </dl>
  )
}

function Itbms({ t, locale }: { t: T; locale: string }) {
  const c = useItbms()
  return (
    <div>
      <p className="text-sm leading-relaxed text-muted">{t.itbmsIntro}</p>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <Field label={t.amount} prefix="B/.">
          <input
            inputMode="decimal"
            value={c.amount}
            onChange={(e) => c.setAmount(e.target.value)}
            className="w-full bg-transparent text-base font-semibold text-ink tabular-nums outline-none"
          />
        </Field>
        <Field label={t.rate}>
          <select
            value={c.rate}
            onChange={(e) => c.setRate(e.target.value as ItbmsRate)}
            className="w-full bg-transparent text-sm font-medium text-ink outline-none"
          >
            {(Object.keys(ITBMS_RATES) as ItbmsRate[]).map((k) => (
              <option key={k} value={k}>
                {t.rates[k]}
              </option>
            ))}
          </select>
        </Field>
      </div>
      <label className="mt-4 inline-flex items-center gap-2 text-sm text-muted">
        <input
          type="checkbox"
          checked={c.includesTax}
          onChange={(e) => c.setIncludesTax(e.target.checked)}
          className="size-4 accent-[var(--color-accent)]"
        />
        {t.includesTax}
      </label>
      <Ledger
        rows={[
          { label: t.base, value: formatMoney(c.base, locale) },
          { label: `${t.tax} · ${c.ratePct}%`, value: formatMoney(c.tax, locale) },
          { label: t.total, value: formatMoney(c.total, locale), total: true },
        ]}
      />
    </div>
  )
}

function Xiii({ t, locale }: { t: T; locale: string }) {
  const c = useXiii()
  return (
    <div>
      <p className="text-sm leading-relaxed text-muted">{t.xiiiIntro}</p>
      <div className="mt-5">
        <Field label={t.salary} prefix="B/.">
          <input
            inputMode="decimal"
            value={c.salary}
            onChange={(e) => c.setSalary(e.target.value)}
            className="w-full bg-transparent text-base font-semibold text-ink tabular-nums outline-none"
          />
        </Field>
      </div>
      <Ledger
        rows={[
          { label: t.perYear, value: formatMoney(c.perYear, locale) },
          { label: t.perInstallment, value: formatMoney(c.perInstallment, locale), total: true },
        ]}
      />
      <p className="mt-3 text-xs text-muted">{t.xiiiNote}</p>
    </div>
  )
}

/** Calculadoras de ITBMS y décimo tercer mes con pestañas. */
export function CalcPanel({
  t,
  locale,
  show,
  title,
}: {
  t: T
  locale: string
  show: ('itbms' | 'xiii')[]
  title: string
}) {
  const uid = useId()
  const [tab, setTab] = useState<'itbms' | 'xiii'>(show[0] ?? 'itbms')
  const { refs, onKeyDown } = useRovingTabs(show, tab, setTab)
  const labels = { itbms: t.itbmsTitle, xiii: t.xiiiTitle }
  return (
    <div className="flex h-full flex-col">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-[0.68rem] font-semibold tracking-[0.14em] text-muted uppercase">
          {title}
        </p>
        {show.length > 1 && (
          <div
            role="tablist"
            aria-label={t.label}
            onKeyDown={onKeyDown}
            className="inline-flex rounded-ui border border-line bg-surface p-0.5"
          >
            {show.map((k) => (
              <button
                key={k}
                ref={(el) => {
                  refs.current[k] = el
                }}
                id={`${uid}-${k}`}
                role="tab"
                type="button"
                aria-selected={tab === k}
                aria-controls={`${uid}-panel`}
                tabIndex={tab === k ? 0 : -1}
                onClick={() => setTab(k)}
                className={`rounded-[7px] px-3.5 py-1.5 text-xs font-semibold transition ${
                  tab === k
                    ? 'bg-white text-ink shadow-[0_1px_3px_rgba(11,31,63,0.15)] ring-1 ring-line'
                    : 'text-muted hover:text-ink'
                }`}
              >
                {labels[k]}
              </button>
            ))}
          </div>
        )}
      </div>
      <p className={`${serif} mt-5 text-xl text-ink`}>{labels[tab]}</p>
      <div
        id={`${uid}-panel`}
        role={show.length > 1 ? 'tabpanel' : undefined}
        aria-labelledby={show.length > 1 ? `${uid}-${tab}` : undefined}
        className="mt-1"
      >
        {tab === 'itbms' ? <Itbms t={t} locale={locale} /> : <Xiii t={t} locale={locale} />}
      </div>
      <p className="mt-auto pt-5 text-xs leading-relaxed text-muted">{t.calcNote}</p>
    </div>
  )
}

// ─── Biblioteca de publicaciones ───────────────────────────────────────────────────────────────
type LibraryItem = { id: number; category: string; node: ReactNode }
type LibraryProps = {
  label: string
  empty: string
  categories: { value: string; label: string; count: number }[]
  items: LibraryItem[]
}

/** Filtro por categoría (la categoría queda en la URL: ?c=noticias). */
export function Library(props: LibraryProps) {
  const searchParams = useSearchParams()
  const c = searchParams.get('c')
  const active = c && props.categories.some((cat) => cat.value === c) ? c : 'all'
  const select = (value: string) => {
    const url = new URL(window.location.href)
    if (value === 'all') url.searchParams.delete('c')
    else url.searchParams.set('c', value)
    window.history.replaceState(null, '', url)
  }
  return <LibraryView {...props} active={active} onSelect={select} />
}

export function LibraryView({
  label,
  empty,
  categories,
  items,
  active = 'all',
  onSelect,
}: LibraryProps & { active?: string; onSelect?: (value: string) => void }) {
  const ids = categories.map((c) => c.value)
  const { refs, onKeyDown } = useRovingTabs(ids, active, (v) => onSelect?.(v))
  const visible = items.filter((i) => active === 'all' || i.category === active)
  return (
    <div>
      <div
        role="tablist"
        aria-label={label}
        onKeyDown={onKeyDown}
        className="-mx-5 flex gap-1 overflow-x-auto border-b border-line px-5 [scrollbar-width:none] sm:mx-0 sm:px-0 [&::-webkit-scrollbar]:hidden"
      >
        {categories.map((cat) => {
          const on = cat.value === active
          return (
            <button
              key={cat.value}
              ref={(el) => {
                refs.current[cat.value] = el
              }}
              type="button"
              role="tab"
              aria-selected={on}
              tabIndex={on ? 0 : -1}
              onClick={() => onSelect?.(cat.value)}
              className={`relative -mb-px flex shrink-0 items-center gap-2 border-b-2 px-3 py-3.5 text-sm font-semibold whitespace-nowrap transition sm:px-4 ${
                on ? 'border-accent text-ink' : 'border-transparent text-muted hover:text-ink'
              }`}
            >
              {cat.label}
              <span
                className={`rounded-full px-1.5 py-px text-[0.65rem] tabular-nums ${on ? 'bg-accent text-white' : 'bg-surface text-muted'}`}
              >
                {cat.count}
              </span>
            </button>
          )
        })}
      </div>
      {visible.length ? (
        <ul className="divide-y divide-line">
          {visible.map((i) => (
            <li key={i.id}>{i.node}</li>
          ))}
        </ul>
      ) : (
        <p className="mt-8 rounded-card border border-dashed border-line p-10 text-center text-muted">
          {empty}
        </p>
      )}
    </div>
  )
}

/** Columnas que ocupa la celda de relleno (2 columnas en móvil, 3 en tableta, 4 en escritorio). */
function fillerSpan(n: number) {
  const sm = ['col-span-2', ''][n % 2]
  const md = ['md:col-span-3', 'md:col-span-2', 'md:col-span-1'][n % 3]
  const lg = ['lg:col-span-4', 'lg:col-span-3', 'lg:col-span-2', 'lg:col-span-1'][n % 4]
  return `${sm} ${md} ${lg}`
}

// ─── Directorio del equipo ─────────────────────────────────────────────────────────────────────
type DirectoryGroup = { id: string; name: string; description?: string | null; count: number }

/** Asesores por grupo: pestañas con conteo, descripción del grupo activo y retícula de fichas. */
export function TeamDirectory({
  groups,
  items,
  allLabel,
  label,
  filler,
}: {
  groups: DirectoryGroup[]
  items: { id: number; group: string; node: ReactNode }[]
  allLabel: string
  label: string
  /** Celda que completa la última fila en la vista "Todo" */
  filler?: ReactNode
}) {
  const ids = ['all', ...groups.map((g) => g.id)]
  const [active, setActive] = useState('all')
  const { refs, onKeyDown } = useRovingTabs(ids, active, setActive)
  const group = groups.find((g) => g.id === active)
  const visible = items.filter((i) => active === 'all' || i.group === active)
  const tabs = [{ id: 'all', name: allLabel, count: items.length }, ...groups]
  return (
    <div>
      <div
        role="tablist"
        aria-label={label}
        onKeyDown={onKeyDown}
        className="-mx-5 flex gap-1 overflow-x-auto border-b border-line px-5 [scrollbar-width:none] sm:mx-0 sm:px-0 [&::-webkit-scrollbar]:hidden"
      >
        {tabs.map((g) => {
          const on = g.id === active
          return (
            <button
              key={g.id}
              ref={(el) => {
                refs.current[g.id] = el
              }}
              type="button"
              role="tab"
              aria-selected={on}
              tabIndex={on ? 0 : -1}
              onClick={() => setActive(g.id)}
              className={`relative -mb-px flex shrink-0 items-center gap-2 border-b-2 px-3 py-3.5 text-sm font-semibold whitespace-nowrap transition sm:px-4 ${
                on ? 'border-accent text-ink' : 'border-transparent text-muted hover:text-ink'
              }`}
            >
              {g.name}
              <span
                className={`rounded-full px-1.5 py-px text-[0.65rem] tabular-nums ${on ? 'bg-accent text-white' : 'bg-surface text-muted'}`}
              >
                {g.count}
              </span>
            </button>
          )
        })}
      </div>
      <div key={active} className="cz-fade-in">
        {group?.description && (
          <p className="mt-6 max-w-3xl border-l-2 border-accent pl-4 text-[0.95rem] leading-relaxed text-muted">
            {group.description}
          </p>
        )}
        <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
          {visible.map((i) => (
            <div key={i.id} className="flex">
              {i.node}
            </div>
          ))}
          {filler && active === 'all' && fillerSpan(visible.length) && (
            <div className={`flex ${fillerSpan(visible.length)}`}>{filler}</div>
          )}
        </div>
      </div>
    </div>
  )
}
