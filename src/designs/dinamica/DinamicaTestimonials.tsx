'use client'

import { useState } from 'react'
import { Icon } from '@/components/Icon'

type Item = { id: number; quote: string; author: string; company?: string | null; position?: string | null }

const initialsOf = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0])
    .join('')
    .toUpperCase()

/**
 * Carrusel de testimonios de la propuesta D: mosaico azul con iniciales (sin fotos de clientes) +
 * mosaico oscuro con la cita. Avanza solo con una barra de progreso (se pausa al pasar el mouse o con
 * el foco dentro y con el botón de pausa; con "reducir movimiento" no avanza solo).
 */
export function DinamicaTestimonialsCarousel({
  items,
  labels,
}: {
  items: Item[]
  labels: { prev: string; next: string; client: string; pause: string; play: string }
}) {
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const t = items[i]
  if (!t) return null
  const go = (d: number) => setI((v) => (v + d + items.length) % items.length)
  const many = items.length > 1
  const company = [t.position, t.company].filter(Boolean).join(' · ')

  return (
    <div className={`dn-carousel relative grid gap-4 md:grid-cols-[1fr_2fr] ${paused ? 'is-paused' : ''}`}>
      <div className="dn-tile relative grid min-h-[260px] place-items-center overflow-hidden bg-gradient-to-br from-[#1f3a9e] to-[#2c4fbf] md:min-h-[380px]">
        <div aria-hidden className="dn-dots absolute inset-0 text-white/10" />
        <span key={`i-${t.id}`} className="dn-swap relative font-display text-[7rem] leading-none font-bold text-white sm:text-[9rem]" aria-hidden>
          {initialsOf(t.author)}
        </span>
        <span className="absolute top-5 left-5 dn-chip is-glass">{labels.client}</span>
        {t.company && (
          <span key={`c-${t.id}`} className="dn-swap-2 absolute right-5 bottom-5 left-5 truncate rounded-full bg-pop px-3.5 py-1.5 text-center text-xs font-bold text-ink">
            {t.company}
          </span>
        )}
      </div>
      <figure className="dn-tile dn-dark flex flex-col bg-ink p-7 text-white sm:p-12">
        <Icon name="quote" className="size-10 text-pop" strokeWidth={1.8} />
        <blockquote key={`q-${t.id}`} className="dn-swap mt-6 text-lg leading-relaxed text-white/90 sm:text-2xl sm:leading-relaxed">
          “{t.quote}”
        </blockquote>
        <figcaption className="mt-auto flex flex-wrap items-end justify-between gap-6 pt-10">
          <span key={`a-${t.id}`} className="dn-swap-2">
            <span className="block font-display text-2xl leading-none font-bold uppercase">{t.author}</span>
            {company && <span className="mt-1.5 block text-sm text-white/60">{company}</span>}
          </span>
          {many && (
            <span className="flex items-center gap-3">
              <span className="font-display text-lg font-bold text-white/60 tabular-nums">
                {String(i + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                aria-label={paused ? labels.play : labels.pause}
                aria-pressed={paused}
                className="grid size-12 place-items-center rounded-2xl bg-white/10 transition hover:bg-white/20 motion-reduce:hidden"
              >
                <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden>
                  {paused ? <path d="M8 5.5v13l10.5-6.5z" /> : <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" />}
                </svg>
              </button>
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label={labels.prev}
                className="grid size-12 place-items-center rounded-2xl bg-white/10 transition hover:bg-white/20"
              >
                <Icon name="arrow" className="size-4 rotate-180" />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label={labels.next}
                className="grid size-12 place-items-center rounded-2xl bg-pop text-ink transition hover:brightness-95"
              >
                <Icon name="arrow" className="size-4" />
              </button>
            </span>
          )}
        </figcaption>
        {many && (
          <div className="mt-8 flex gap-2" aria-hidden>
            {items.map((it, k) => (
              <span key={it.id} className="h-1 flex-1 overflow-hidden rounded-full bg-white/15">
                {k < i && <span className="block h-full w-full bg-pop/60" />}
                {k === i && (
                  <span
                    key={`p-${t.id}`}
                    className="dn-autoplay block h-full w-full bg-pop"
                    onAnimationEnd={() => {
                      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) go(1)
                    }}
                  />
                )}
              </span>
            ))}
          </div>
        )}
      </figure>
    </div>
  )
}
