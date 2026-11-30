'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Icon } from '@/components/Icon'
import type { Need } from './needs'

export type NeedService = { slug: string; title: string; href: string; icon: string }
export type NeedBooking = { href: string; external: boolean }

type Props = {
  needs: Need[]
  services: Record<string, NeedService>
  /** enlace de agenda por departamento (nombre → enlace) y el general */
  booking: Record<string, NeedBooking> & { _default: NeedBooking }
  variant: 'confianza' | 'dinamica'
}

function BookingLink({ link, className, children }: { link: NeedBooking; className: string; children: React.ReactNode }) {
  return link.external ? (
    <a href={link.href} target="_blank" rel="noopener noreferrer" className={className} data-track="booking-needs">
      {children}
    </a>
  ) : (
    <Link href={link.href} className={className} data-track="booking-needs">
      {children}
    </Link>
  )
}

/** "¿En qué etapa está tu empresa?": pestañas → servicios recomendados y agenda con el área indicada. */
export function NeedsExplorer({ needs, services, booking, variant }: Props) {
  const [active, setActive] = useState(needs[0]?.id)
  const need = needs.find((n) => n.id === active) ?? needs[0]
  if (!need) return null
  const recommended = need.services.map((s) => services[s]).filter(Boolean)
  const link = booking[need.department] ?? booking._default

  if (variant === 'confianza') {
    return (
      <div>
        <div role="tablist" className="flex flex-wrap justify-center gap-2">
          {needs.map((n) => (
            <button
              key={n.id}
              role="tab"
              type="button"
              aria-selected={n.id === need.id}
              onClick={() => setActive(n.id)}
              className={`rounded-full px-4 py-2.5 text-sm font-medium transition ${
                n.id === need.id ? 'bg-accent text-white shadow-[0_8px_20px_-10px_rgba(31,91,255,0.9)]' : 'bg-white/70 text-ink hover:bg-white'
              }`}
            >
              {n.label}
            </button>
          ))}
        </div>
        <div className="mt-10 grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
          <div className="relative rounded-[20px] bg-white p-6 shadow-[0_30px_60px_-30px_rgba(13,27,51,0.35)] sm:p-8">
            <Sparkle className="absolute -top-5 -right-4 size-12 text-accent" />
            <p className="font-display text-xl text-ink">Servicios recomendados</p>
            <ul className="mt-5 divide-y divide-line">
              {recommended.map((s) => (
                <li key={s.slug}>
                  <Link href={s.href} className="group flex items-center gap-4 py-3.5">
                    <span className="grid size-10 place-items-center rounded-xl bg-accent-soft text-accent">
                      <Icon name={s.icon} className="size-5" />
                    </span>
                    <span className="flex-1 font-medium text-ink group-hover:text-accent">{s.title}</span>
                    <Icon name="arrow" className="size-4 text-accent transition group-hover:translate-x-1" />
                  </Link>
                </li>
              ))}
            </ul>
            <BookingLink link={link} className="btn-accent mt-6 w-full">
              Agendar con {need.department}
            </BookingLink>
          </div>
          <div>
            <p className="flex items-center gap-2 text-sm font-semibold text-accent">
              <Icon name="calendar" className="size-4" /> {need.label}
            </p>
            <h3 className="mt-4 font-display text-3xl leading-tight text-ink sm:text-[2.6rem]">{need.title}</h3>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted">{need.text}</p>
          </div>
        </div>
      </div>
    )
  }

  // D · Dinámica: chips sobre panel azul hielo + dos tarjetas blancas
  return (
    <div>
      <div role="tablist" className="flex flex-wrap justify-center gap-2">
        {needs.map((n) => (
          <button
            key={n.id}
            role="tab"
            type="button"
            aria-selected={n.id === need.id}
            onClick={() => setActive(n.id)}
            className={`rounded-full px-4 py-2 text-[0.8rem] font-semibold transition ${
              n.id === need.id ? 'bg-ink text-white' : 'bg-white text-ink hover:bg-white/80'
            }`}
          >
            {n.label}
          </button>
        ))}
      </div>
      <div className="mt-6 grid gap-3 md:grid-cols-[1.4fr_1fr]">
        <div className="rounded-[22px] bg-white p-6 sm:p-7">
          <div className="flex items-center justify-between">
            <p className="font-semibold text-ink">Tu diagnóstico</p>
            <span className="hidden rounded-full border border-line px-3 py-1 text-xs text-muted sm:inline-block">{need.label}</span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-muted">{need.text}</p>
          <ul className="mt-5 grid gap-2 sm:grid-cols-3">
            {recommended.map((s) => (
              <li key={s.slug}>
                <Link
                  href={s.href}
                  className="group flex h-full flex-col justify-between gap-6 rounded-2xl bg-surface p-4 transition hover:bg-ink hover:text-white"
                >
                  <Icon name={s.icon} className="size-6 text-accent group-hover:text-pop" />
                  <span className="text-sm leading-tight font-semibold">{s.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col justify-between rounded-[22px] bg-white p-6 sm:p-7">
          <div>
            <p className="font-semibold text-ink">Siguiente paso</p>
            <p className="mt-1 text-sm text-muted">Agenda con el área indicada</p>
          </div>
          <p className="mt-6 font-display text-4xl leading-none text-ink uppercase">{need.department}</p>
          <BookingLink
            link={link}
            className="mt-6 flex items-center justify-between rounded-2xl bg-ink px-5 py-4 font-semibold text-white transition hover:bg-black"
          >
            Agendar consultoría
            <span className="grid size-9 place-items-center rounded-xl bg-pop text-ink">
              <Icon name="arrowUpRight" className="size-4" />
            </span>
          </BookingLink>
        </div>
      </div>
    </div>
  )
}

/** Destello de 4 puntas (recurso de la propuesta C). */
export function Sparkle({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden fill="currentColor">
      <path d="M17 4c1.2 7.6 3.4 9.8 11 11-7.6 1.2-9.8 3.4-11 11-1.2-7.6-3.4-9.8-11-11 7.6-1.2 9.8-3.4 11-11Z" />
      <path d="M35 22c.8 4.8 2.2 6.2 7 7-4.8.8-6.2 2.2-7 7-.8-4.8-2.2-6.2-7-7 4.8-.8 6.2-2.2 7-7Z" opacity=".85" />
      <path d="M14 30c.6 3.6 1.6 4.6 5 5-3.4.6-4.4 1.6-5 5-.6-3.4-1.6-4.4-5-5 3.4-.4 4.4-1.4 5-5Z" opacity=".7" />
    </svg>
  )
}
