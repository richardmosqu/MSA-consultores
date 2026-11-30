'use client'

// "¿Qué necesita tu empresa?" en versión D: panel azul hielo, etapas como chips y dos mosaicos
// (diagnóstico con servicios recomendados + siguiente paso con la agenda del área indicada).
import Link from 'next/link'
import { useRef, useState } from 'react'
import { Icon } from '@/components/Icon'
import type { NeedBooking, NeedService } from '../NeedsExplorer'

export type NeedItem = {
  id: string
  label: string
  title: string
  text: string
  services: NeedService[]
  department: string
  booking: NeedBooking
}

type Labels = { title: string; intro: string; diagnosis: string; recommended: string; nextStep: string; nextStepText: string; book: string }

/** Titular sobre azul hielo: el *destacado* va en azul rey. */
function PopTitle({ text }: { text: string }) {
  return (
    <>
      {text
        .split(/(\*[^*]+\*)/g)
        .filter(Boolean)
        .map((p, i) =>
          p.startsWith('*') ? (
            <span key={i} className="text-accent">
              {p.slice(1, -1)}
            </span>
          ) : (
            <span key={i}>{p}</span>
          ),
        )}
    </>
  )
}

export function DinamicaNeeds({ items, labels, headingLevel = 2 }: { items: NeedItem[]; labels: Labels; headingLevel?: 2 | 3 }) {
  const [active, setActive] = useState(0)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const need = items[active]
  if (!need) return null
  const H = headingLevel === 2 ? 'h2' : 'h3'
  const panelId = 'dn-needs-panel'

  const onKey = (e: React.KeyboardEvent) => {
    const d = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0
    if (!d) return
    e.preventDefault()
    const next = (active + d + items.length) % items.length
    setActive(next)
    tabs.current[next]?.focus()
  }

  const bookCls =
    'group mt-8 flex items-center justify-between gap-4 rounded-2xl bg-pop px-5 py-4 font-semibold text-ink transition hover:brightness-95'
  const bookInner = (
    <>
      {labels.book}
      <span className="grid size-9 place-items-center rounded-xl bg-ink text-pop">
        <Icon name="arrowUpRight" className="size-4 transition group-hover:rotate-45" />
      </span>
    </>
  )

  return (
    <div className="rounded-[28px] bg-pop p-4 text-ink shadow-[0_40px_80px_-50px_rgba(6,13,46,0.8)] sm:p-8 lg:p-10">
      <div className="grid gap-4 px-2 pt-2 sm:px-0 sm:pt-0 lg:grid-cols-[1.1fr_1fr] lg:items-end lg:gap-12">
        <H className="font-display text-[2.4rem] leading-[0.95] font-bold uppercase sm:text-5xl lg:text-6xl">
          <PopTitle text={labels.title} />
        </H>
        <p className="text-base leading-relaxed text-ink/75 lg:pb-1">{labels.intro}</p>
      </div>

      <div role="tablist" aria-orientation="horizontal" onKeyDown={onKey} className="mt-7 flex flex-wrap gap-2">
        {items.map((n, i) => (
          <button
            key={n.id}
            ref={(el) => {
              tabs.current[i] = el
            }}
            id={`dn-need-${n.id}`}
            role="tab"
            type="button"
            aria-selected={i === active}
            aria-controls={panelId}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            className={`inline-flex items-center gap-2.5 rounded-full py-2 pr-4 pl-2 text-left text-[0.82rem] font-semibold transition ${
              i === active ? 'bg-ink text-white' : 'bg-white/65 text-ink hover:bg-white'
            }`}
          >
            <span
              className={`grid size-6 shrink-0 place-items-center rounded-full font-display text-[0.8rem] ${
                i === active ? 'bg-pop text-ink' : 'bg-ink/10'
              }`}
            >
              {i + 1}
            </span>
            {n.label}
          </button>
        ))}
      </div>

      <div id={panelId} role="tabpanel" aria-labelledby={`dn-need-${need.id}`} className="mt-4 grid gap-3 lg:grid-cols-[1.55fr_1fr]">
        <div key={`a-${need.id}`} className="dn-swap rounded-[22px] bg-white p-6 sm:p-8">
          <div className="flex items-center justify-between gap-4">
            <p className="dn-eyebrow text-muted">{labels.diagnosis}</p>
            <span className="font-display text-lg font-bold text-muted tabular-nums">
              {String(active + 1).padStart(2, '0')}
              <span className="text-line"> / {String(items.length).padStart(2, '0')}</span>
            </span>
          </div>
          <p className="mt-5 font-display text-3xl leading-[0.95] font-bold uppercase sm:text-4xl">{need.title}</p>
          <p className="mt-4 max-w-2xl leading-relaxed text-muted">{need.text}</p>
          <p className="mt-7 text-[0.7rem] font-semibold tracking-[0.14em] text-muted uppercase">{labels.recommended}</p>
          <ul className="mt-3 grid gap-2 sm:grid-cols-3">
            {need.services.map((s) => (
              <li key={s.slug}>
                <Link
                  href={s.href}
                  className="group flex h-full items-center gap-3 rounded-2xl bg-surface p-3.5 transition hover:bg-ink hover:text-white sm:flex-col sm:items-start sm:justify-between sm:gap-5 sm:p-4"
                >
                  <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-white text-accent transition group-hover:bg-pop group-hover:text-ink">
                    <Icon name={s.icon} className="size-[1.1rem]" />
                  </span>
                  <span className="flex-1 text-sm leading-tight font-semibold">{s.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div key={`b-${need.id}`} className="dn-swap-2 dn-dark flex flex-col rounded-[22px] bg-ink p-6 text-white sm:p-8">
          <p className="dn-eyebrow is-pop text-white/60">{labels.nextStep}</p>
          <p className="mt-2 text-sm text-white/60">{labels.nextStepText}</p>
          <p className="mt-auto pt-10 font-display text-[2.6rem] leading-[0.92] font-bold text-pop uppercase sm:text-5xl">{need.department}</p>
          {need.booking.external ? (
            <a href={need.booking.href} target="_blank" rel="noopener noreferrer" className={bookCls} data-track="booking-needs">
              {bookInner}
            </a>
          ) : (
            <Link href={need.booking.href} className={bookCls} data-track="booking-needs">
              {bookInner}
            </Link>
          )}
        </div>
      </div>
    </div>
  )
}
