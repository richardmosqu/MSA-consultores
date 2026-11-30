'use client'

import { useState } from 'react'
import { Icon } from '@/components/Icon'

type Item = { id: number; quote: string; author: string; company?: string | null }

/** Carrusel de testimonios de la propuesta D: tarjeta azul con iniciales + tarjeta oscura con la cita. */
export function DinamicaTestimonialsCarousel({ items }: { items: Item[] }) {
  const [i, setI] = useState(0)
  const t = items[i]
  if (!t) return null
  const go = (d: number) => setI((v) => (v + d + items.length) % items.length)
  const initials = t.author
    .split(' ')
    .map((p) => p[0])
    .slice(0, 2)
    .join('')
  return (
    <div className="relative grid gap-4 md:grid-cols-[1fr_2fr]">
      <div className="relative grid aspect-square place-items-center overflow-hidden rounded-[24px] bg-accent md:aspect-auto">
        <span className="font-display text-[7rem] leading-none text-white">{initials}</span>
        <span className="absolute bottom-5 left-5 rounded-full bg-pop px-3 py-1 text-xs font-bold text-ink">
          {t.company}
        </span>
      </div>
      <figure className="flex flex-col justify-between rounded-[24px] bg-ink p-8 text-white sm:p-12">
        <blockquote className="text-xl leading-relaxed sm:text-2xl">“{t.quote}”</blockquote>
        <figcaption className="mt-10 flex items-end justify-between gap-4">
          <span>
            <span className="block font-semibold">{t.author}</span>
            <span className="block text-sm text-white/60">{t.company}</span>
          </span>
          <span className="flex gap-2">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Anterior"
              className="grid size-11 place-items-center rounded-full bg-white/10 hover:bg-white/20"
            >
              <Icon name="arrow" className="size-4 rotate-180" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Siguiente"
              className="grid size-11 place-items-center rounded-full bg-pop text-ink hover:brightness-95"
            >
              <Icon name="arrow" className="size-4" />
            </button>
          </span>
        </figcaption>
      </figure>
    </div>
  )
}
