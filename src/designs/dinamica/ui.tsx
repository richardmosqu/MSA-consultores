// Piezas comunes de la propuesta D · Dinámica: encabezados condensados, enlaces, mosaicos y la
// cabecera compacta (banda en degradado + migas + foto) que comparten las páginas internas.
import Link from 'next/link'
import { Breadcrumbs, type Crumb } from '@/components/Breadcrumbs'
import { Highlight } from '@/components/Highlight'
import { Icon } from '@/components/Icon'
import { Photo, hasPhoto } from '@/components/Photo'
import type { Media } from '@/payload-types'
import type { DemoPhotoKey } from '@/lib/demo-photos'
import type { Site } from '@/lib/site'

/** Titular condensado en mayúsculas (Barlow Condensed 700). */
export const heading = 'font-display font-bold uppercase leading-[0.92] tracking-[-0.005em]'

export const linkCtx = (site: Site) => ({ settings: site.settings, locale: site.locale, whatsappMessage: site.whatsappMessage })

export const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0])
    .join('')
    .toUpperCase()

export const pad = (n: number) => String(n).padStart(2, '0')

/** Enlace interno (Link) o externo (pestaña nueva) según el destino. */
export function SmartLink({
  link,
  className,
  children,
  track,
  ariaLabel,
}: {
  link: { href: string; external?: boolean }
  className?: string
  children: React.ReactNode
  track?: string
  ariaLabel?: string
}) {
  if (link.external) {
    return (
      <a href={link.href} target="_blank" rel="noopener noreferrer" className={className} data-track={track} aria-label={ariaLabel}>
        {children}
      </a>
    )
  }
  return (
    <Link href={link.href} className={className} data-track={track} aria-label={ariaLabel}>
      {children}
    </Link>
  )
}

/** Cuadro con flecha que gira al pasar el mouse por la tarjeta (`group`). */
export function ArrowBox({ tone = 'line', size = 'md', className = '' }: { tone?: 'line' | 'pop' | 'ink' | 'glass' | 'white'; size?: 'sm' | 'md' | 'lg'; className?: string }) {
  const tones = {
    line: 'border-2 border-current group-hover:bg-ink group-hover:text-pop group-hover:border-ink',
    pop: 'bg-pop text-ink',
    ink: 'bg-ink text-pop',
    glass: 'bg-white/10 text-white ring-1 ring-white/20 group-hover:bg-pop group-hover:text-ink group-hover:ring-pop',
    white: 'bg-white text-ink',
  }
  const sizes = { sm: 'size-10 rounded-xl', md: 'size-12 rounded-2xl', lg: 'size-20 rounded-3xl sm:size-24' }
  const icon = { sm: 'size-4', md: 'size-5', lg: 'size-9' }
  return (
    <span aria-hidden className={`grid shrink-0 place-items-center transition duration-300 ${tones[tone]} ${sizes[size]} ${className}`}>
      <Icon name="arrowUpRight" className={`${icon[size]} transition duration-300 group-hover:rotate-45`} strokeWidth={size === 'lg' ? 1.6 : 2} />
    </span>
  )
}

/** Encabezado de sección: etiqueta + titular condensado a la izquierda; intro y acción a la derecha. */
export function SectionHead({
  eyebrow,
  title,
  intro,
  dark = false,
  action,
  center = false,
  className = '',
}: {
  eyebrow?: string | null
  title?: string | null
  intro?: string | null
  dark?: boolean
  action?: React.ReactNode
  center?: boolean
  className?: string
}) {
  if (!eyebrow && !title && !intro) return null
  if (center) {
    return (
      <div className={`mx-auto mb-10 max-w-3xl text-center sm:mb-14 ${className}`}>
        {eyebrow && <p className={`dn-eyebrow mb-5 ${dark ? 'text-white/70' : 'text-muted'}`}>{eyebrow}</p>}
        {title && (
          <h2 className={`${heading} text-[2.6rem] sm:text-6xl ${dark ? 'text-white' : 'text-ink'}`}>
            <Highlight text={title} dark={dark} />
          </h2>
        )}
        {intro && <p className={`mx-auto mt-5 max-w-2xl text-base leading-relaxed sm:text-lg ${dark ? 'text-white/70' : 'text-muted'}`}>{intro}</p>}
        {action && <div className="mt-7 flex justify-center">{action}</div>}
      </div>
    )
  }
  return (
    <div className={`mb-10 grid gap-6 sm:mb-14 lg:grid-cols-[1.25fr_1fr] lg:items-end lg:gap-16 ${className}`}>
      <div>
        {eyebrow && <p className={`dn-eyebrow mb-5 ${dark ? 'text-white/70' : 'text-muted'}`}>{eyebrow}</p>}
        {title && (
          <h2 className={`${heading} text-[2.6rem] sm:text-6xl ${dark ? 'text-white' : 'text-ink'}`}>
            <Highlight text={title} dark={dark} />
          </h2>
        )}
      </div>
      {(intro || action) && (
        <div className="flex flex-col items-start gap-6 lg:pb-1">
          {intro && <p className={`text-base leading-relaxed sm:text-lg ${dark ? 'text-white/70' : 'text-muted'}`}>{intro}</p>}
          {action}
        </div>
      )}
    </div>
  )
}

/** Enlace discreto "Ver todo ↗" con cuadro de flecha. */
export function MoreLink({ href, label, dark = false }: { href: string; label: string; dark?: boolean }) {
  return (
    <Link href={href} className={`group inline-flex items-center gap-4 font-semibold ${dark ? 'text-white' : 'text-ink'}`}>
      {label}
      <ArrowBox tone={dark ? 'glass' : 'line'} size="sm" />
    </Link>
  )
}

/** Titular que entra palabra por palabra (portadas). Respeta los *destacados*. */
export function WordsTitle({ text, className = '', as: Tag = 'h1' }: { text: string; className?: string; as?: 'h1' | 'h2' }) {
  const parts = text.split(/(\*[^*]+\*)/g).filter(Boolean)
  const hasHl = parts.some((p) => p.startsWith('*'))
  let w = 0
  return (
    <Tag className={`words-in ${className}`} aria-label={text.replace(/\*/g, '')}>
      {parts.map((part, i) => {
        const hl = part.startsWith('*') && part.endsWith('*')
        const words = (hl ? part.slice(1, -1) : part).split(/\s+/).filter(Boolean)
        return (
          <span key={i} aria-hidden className={hl ? 'text-pop' : hasHl ? 'text-white' : undefined}>
            {words.map((word, j) => (
              <span key={j}>
                <span className="word">
                  <span style={{ '--w': w++ } as React.CSSProperties}>{word}</span>
                </span>{' '}
              </span>
            ))}
          </span>
        )
      })}
    </Tag>
  )
}

/**
 * Cabecera compacta de páginas internas: banda en degradado azul noche → azul, migas, titular condensado
 * y un mosaico con foto (zoom lento). `aside` se pinta sobre la foto (chips en vivo, datos).
 */
export function PageHero({
  crumbs,
  eyebrow,
  title,
  intro,
  media,
  demo,
  aside,
  titleSize = 'lg',
  children,
}: {
  crumbs?: Crumb[]
  eyebrow?: string | null
  title: string
  intro?: string | null
  media?: number | Media | null
  demo?: DemoPhotoKey
  aside?: React.ReactNode
  /** 'md' para titulares largos (artículos) */
  titleSize?: 'lg' | 'md'
  children?: React.ReactNode
}) {
  const withPhoto = hasPhoto(media, demo)
  const longIntro = (intro?.length ?? 0) > 240
  return (
    <section className="relative">
      <div className="dn-grad on-dark relative overflow-hidden text-white">
        <div aria-hidden className="dn-orbits" />
        <div
          className={`container-site relative grid gap-10 pt-28 pb-14 sm:pt-36 sm:pb-20 ${
            withPhoto ? 'lg:grid-cols-[1.2fr_1fr] lg:items-end lg:gap-14' : ''
          }`}
        >
          <div className="stagger-in min-w-0">
            {crumbs && <Breadcrumbs items={crumbs} />}
            {eyebrow && <p className="dn-chip mb-6">{eyebrow}</p>}
            <h1
              className={`${heading} break-words ${
                titleSize === 'md' ? 'text-[2.35rem] sm:text-5xl lg:text-[3.6rem]' : 'text-[2.75rem] sm:text-6xl lg:text-7xl'
              }`}
            >
              <Highlight text={title} dark />
            </h1>
            {intro && (
              <p className={`mt-6 max-w-2xl leading-relaxed text-white/75 ${longIntro ? 'text-[0.98rem]' : 'text-base sm:text-lg'}`}>{intro}</p>
            )}
            {children}
          </div>
          {withPhoto && (
            <div className="stagger-in">
              <div className="dn-tile aspect-[4/3] bg-white/5 shadow-[0_40px_80px_-40px_rgba(0,0,0,0.7)] lg:aspect-[5/4]">
                <Photo media={media} demo={demo} size="wide" priority sizes="(min-width: 1024px) 40vw, 100vw" className="ken-burns" />
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#060d2e]/70 via-transparent to-transparent" />
                {aside && <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-end gap-2 sm:inset-x-5 sm:bottom-5">{aside}</div>}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
