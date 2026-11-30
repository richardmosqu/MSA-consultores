// Piezas comunes de B · Cercana: secciones enmarcadas, encabezados con etiqueta píldora,
// tarjeta de servicio con foto y utilidades pequeñas.
import Link from 'next/link'
import type { ReactNode } from 'react'
import { CornerArrow } from '@/components/ButtonLink'
import { Highlight } from '@/components/Highlight'
import { Icon } from '@/components/Icon'
import { Photo } from '@/components/Photo'
import { reveal } from '@/components/motion/reveal'
import { href, type Locale } from '@/i18n/config'
import type { Site } from '@/lib/site'
import { photoForService, photoSets, type DemoPhotoKey } from '@/lib/demo-photos'
import type { Service, Testimonial } from '@/payload-types'

export type Theme = 'light' | 'mist' | 'dark' | null | undefined

export const linkCtx = (site: Site) => ({
  settings: site.settings,
  locale: site.locale,
  whatsappMessage: site.whatsappMessage,
})

/** Sección: blanca a sangre, o panel gris / azul noche redondeado con margen al borde. */
export function CSection({
  theme,
  id,
  className = '',
  children,
}: {
  theme?: Theme
  id?: string
  className?: string
  children: ReactNode
}) {
  if (theme === 'mist' || theme === 'dark') {
    return (
      <section id={id} className={`c-section scroll-mt-24 py-2 sm:py-3 ${className}`}>
        <div
          className={`frame relative overflow-hidden py-16 sm:py-24 ${
            theme === 'dark' ? 'on-dark bg-ink text-white' : 'bg-surface'
          }`}
        >
          {children}
        </div>
      </section>
    )
  }
  return (
    <section id={id} className={`c-section scroll-mt-24 py-16 sm:py-24 ${className}`}>
      {children}
    </section>
  )
}

/** Etiqueta píldora con punto azul. */
export function Eyebrow({ children, dark = false, className = '' }: { children: ReactNode; dark?: boolean; className?: string }) {
  return (
    <p className={`${dark ? 'pill-label-dark' : 'pill-label'} gap-2 ${className}`}>
      <span aria-hidden className={`size-1.5 rounded-full ${dark ? 'bg-white' : 'bg-accent'}`} />
      {children}
    </p>
  )
}

/**
 * Encabezado de sección. "split": título a la izquierda, introducción y acción a la derecha
 * (como las referencias de fintech tranquilas); "center": centrado.
 */
export function CHead({
  eyebrow,
  title,
  intro,
  dark = false,
  layout = 'split',
  aside,
  className = '',
  as: Tag = 'h2',
}: {
  eyebrow?: ReactNode
  title?: string | null
  intro?: ReactNode
  dark?: boolean
  layout?: 'split' | 'center' | 'stack'
  aside?: ReactNode
  className?: string
  as?: 'h1' | 'h2'
}) {
  if (!eyebrow && !title && !intro && !aside) return null
  const heading = (
    <>
      {eyebrow && <Eyebrow dark={dark}>{eyebrow}</Eyebrow>}
      {title && (
        <Tag className={`display-lg mt-5 ${dark ? 'text-white' : 'text-ink'}`}>
          <Highlight text={title} dark={dark} />
        </Tag>
      )}
    </>
  )
  const introEl = intro ? (
    <p className={`text-base leading-relaxed sm:text-[1.05rem] ${dark ? 'text-white/70' : 'text-muted'}`}>{intro}</p>
  ) : null

  if (layout === 'center') {
    return (
      <div {...reveal('up')} className={`mx-auto mb-12 max-w-3xl text-center sm:mb-16 [&_.pill-label]:mx-auto [&_.pill-label-dark]:mx-auto ${className}`}>
        {heading}
        {introEl && <div className="mx-auto mt-5 max-w-2xl">{introEl}</div>}
        {aside && <div className="mt-8 flex justify-center">{aside}</div>}
      </div>
    )
  }
  if (layout === 'stack') {
    return (
      <div {...reveal('up')} className={`mb-10 max-w-xl ${className}`}>
        {heading}
        {introEl && <div className="mt-5">{introEl}</div>}
        {aside && <div className="mt-8">{aside}</div>}
      </div>
    )
  }
  return (
    <div {...reveal('up')} className={`mb-12 grid gap-6 sm:mb-16 lg:grid-cols-12 lg:items-end lg:gap-10 ${className}`}>
      <div className="lg:col-span-7">{heading}</div>
      {(introEl || aside) && (
        <div className="space-y-6 lg:col-span-5 lg:pb-1.5">
          {introEl}
          {aside}
        </div>
      )}
    </div>
  )
}

/** "Ver todo ↗" con círculo de flecha. */
export function MoreLink({ href: to, label, dark = false }: { href: string; label: string; dark?: boolean }) {
  return (
    <Link href={to} className={`group inline-flex items-center gap-3 text-sm font-semibold ${dark ? 'text-white' : 'text-ink'}`}>
      <span className="underline-offset-4 group-hover:underline">{label}</span>
      <CornerArrow dark={dark} />
    </Link>
  )
}

/** Iniciales para avatares de clientes ("Rogelio Romero" → "RR"). */
export const initials = (name?: string | null) =>
  (name ?? '')
    .split(/\s+/)
    .filter((p) => /^\p{L}/u.test(p))
    .slice(0, 2)
    .map((p) => p[0])
    .join('')
    .toUpperCase()

export function InitialsAvatar({ name, className = '', dark = false }: { name?: string | null; className?: string; dark?: boolean }) {
  return (
    <span
      aria-hidden
      className={`grid shrink-0 place-items-center rounded-dot font-display ${
        dark ? 'bg-white/15 text-white ring-1 ring-white/25' : 'bg-accent-soft text-accent'
      } ${className}`}
    >
      {initials(name)}
    </span>
  )
}

/** Frase corta de un testimonio (para tarjetas pequeñas): la oración más breve que diga algo. */
export function shortQuote(items: Testimonial[], max = 120): { quote: string; t: Testimonial } | null {
  let best: { quote: string; t: Testimonial } | null = null
  for (const t of items) {
    const sentences = t.quote.match(/[^.!?]+[.!?]?/g)?.map((s) => s.trim()) ?? []
    for (const s of sentences) {
      if (s.length < 40) continue
      if (!best || s.length < best.quote.length) best = { quote: s, t }
    }
  }
  if (!best && items[0]) best = { quote: items[0].quote, t: items[0] }
  if (best && best.quote.length > max) {
    // Corta en un límite de palabra y cierra con puntos suspensivos.
    const cut = best.quote.slice(0, max).replace(/[\s,;:]+\S*$/, '')
    best = { ...best, quote: cut + '…' }
  }
  return best
}

/** Foto de ejemplo estable por índice dentro de un grupo. */
export const pick = (set: readonly DemoPhotoKey[], i: number) => set[((i % set.length) + set.length) % set.length]
export const workPhotos = photoSets.work
export const culturePhotos = photoSets.culture

/** Minutos de lectura aproximados de un documento de Lexical. */
export function readingMinutes(data: unknown) {
  let words = 0
  const walk = (n: unknown) => {
    if (!n || typeof n !== 'object') return
    const node = n as { text?: unknown; children?: unknown[]; root?: unknown }
    if (typeof node.text === 'string') words += node.text.split(/\s+/).filter(Boolean).length
    if (node.root) walk(node.root)
    node.children?.forEach(walk)
  }
  walk(data)
  return Math.max(1, Math.round(words / 200))
}

export const formatDate = (iso: string | null | undefined, locale: Locale, opts: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'long', year: 'numeric' }) =>
  iso ? new Intl.DateTimeFormat(locale, opts).format(new Date(iso)) : null

/**
 * Tarjeta de servicio con foto a sangre, ícono, título y resumen.
 * `size`: "lg" muestra el resumen siempre; "sm" lo muestra al pasar el mouse (en escritorio).
 */
export function ServiceTile({
  service,
  locale,
  size = 'sm',
  className = '',
  sizes = '(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw',
  index = 0,
}: {
  service: Service
  locale: Locale
  size?: 'sm' | 'lg'
  className?: string
  sizes?: string
  index?: number
}) {
  const demo = photoForService(service.slug) ?? pick(workPhotos, index)
  return (
    <Link
      href={href(locale, 'servicios', service.slug ?? '')}
      className={`c-tile group relative isolate flex flex-col overflow-hidden rounded-card bg-ink text-white ${className}`}
    >
      <Photo
        media={service.image}
        demo={demo}
        size={size === 'lg' ? 'wide' : 'card'}
        sizes={sizes}
        className="-z-10 transition duration-700 ease-out group-hover:scale-[1.05]"
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/90 via-ink/35 to-ink/5 transition duration-500 group-hover:from-ink/95 group-hover:via-ink/50" />
      <div className="flex items-start justify-between gap-3 p-4 sm:p-5">
        <span className="grid size-10 place-items-center rounded-dot bg-white/95 text-accent shadow-sm sm:size-11">
          <Icon name={service.icon ?? 'shield'} className="size-[1.1rem]" />
        </span>
        <CornerArrow dark />
      </div>
      <div className="mt-auto p-4 sm:p-6">
        <h3 className={`font-display leading-tight ${size === 'lg' ? 'text-2xl sm:text-[1.9rem]' : 'text-lg sm:text-xl'}`}>
          {service.title}
        </h3>
        {service.summary && (
          <p
            className={`mt-2 text-sm leading-relaxed text-white/75 ${
              size === 'lg' ? 'line-clamp-3 max-w-md' : 'c-tile-summary line-clamp-2 hidden sm:block'
            }`}
          >
            {service.summary}
          </p>
        )}
      </div>
    </Link>
  )
}
