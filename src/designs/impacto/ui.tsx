// Piezas base de A · Impacto: etiqueta con línea, titulares en mayúsculas, botones rectos con
// barrido diagonal, bandas de color, foto cortada en diagonal y texturas (trama de puntos).
import Link from 'next/link'
import type { Media } from '@/payload-types'
import type { ResolvedLink } from '@/lib/links'
import type { DemoPhotoKey } from '@/lib/demo-photos'
import { Icon } from '@/components/Icon'
import { Photo } from '@/components/Photo'
import { reveal } from '@/components/motion/reveal'

export type Tone = 'white' | 'mist' | 'navy' | 'royal' | 'blue'
export const darkTones: Tone[] = ['navy', 'royal', 'blue']
export const isDark = (t: Tone) => darkTones.includes(t)

/** Tono de fondo según el tema del panel (light / mist / dark) con un valor por defecto propio. */
export const toneFrom = (theme: string | null | undefined, fallback: Tone): Tone =>
  theme === 'dark' ? 'navy' : theme === 'mist' ? 'mist' : theme === 'light' ? (fallback === 'mist' ? 'white' : fallback) : fallback

const toneCls: Record<Tone, string> = {
  white: 'bg-white text-ink',
  mist: 'bg-[#f1f4fb] text-ink',
  navy: 'imp-dark on-dark bg-ink text-white',
  royal: 'imp-dark on-dark bg-[#0a1a6e] text-white',
  blue: 'imp-dark imp-on-blue on-dark bg-accent text-white',
}

/** Sección a sangre con un color de fondo plano. */
export function Band({
  tone = 'white',
  id,
  className = '',
  pad = 'py-20 sm:py-28',
  children,
  label,
}: {
  tone?: Tone
  id?: string
  className?: string
  pad?: string
  children: React.ReactNode
  /** aria-label de la sección (opcional) */
  label?: string
}) {
  return (
    <section id={id} aria-label={label} className={`imp-band relative isolate overflow-clip ${toneCls[tone]} ${pad} ${className}`}>
      {children}
    </section>
  )
}

/** "—— SERVICIOS" */
export function Label({ children, dark = false, className = '', as: Tag = 'p' }: { children: React.ReactNode; dark?: boolean; className?: string; as?: 'p' | 'span' }) {
  return <Tag className={`imp-label ${dark ? 'is-dark' : ''} ${className}`}>{children}</Tag>
}

/** Texto con *destacados*: en claro van en azul MSA; en oscuro, en azul eléctrico claro; sobre azul, en noche. */
export function Hl({ text }: { text?: string | null }) {
  if (!text) return null
  return (
    <>
      {text
        .split(/(\*[^*]+\*)/g)
        .filter(Boolean)
        .map((part, i) =>
          part.length > 2 && part.startsWith('*') && part.endsWith('*') ? (
            <span key={i} className="imp-hl">
              {part.slice(1, -1)}
            </span>
          ) : (
            <span key={i}>{part}</span>
          ),
        )}
    </>
  )
}

type Seg = { t: string; hl: boolean }

/** Divide un titular en palabras (respetando los *destacados*) para animarlo palabra por palabra. */
function tokenize(text: string): Seg[][] {
  const words: Seg[][] = []
  let boundary = true
  for (const part of text.split(/(\*[^*]+\*)/g).filter(Boolean)) {
    const hl = part.length > 2 && part.startsWith('*') && part.endsWith('*')
    const body = hl ? part.slice(1, -1) : part
    for (const chunk of body.split(/(\s+)/)) {
      if (!chunk) continue
      if (/^\s+$/.test(chunk)) {
        boundary = true
        continue
      }
      if (boundary || !words.length) words.push([{ t: chunk, hl }])
      else words[words.length - 1].push({ t: chunk, hl })
      boundary = false
    }
  }
  return words
}

/** Titular que entra palabra por palabra (usar dentro de un elemento con `words-in`). */
export function Words({ text, offset = 0 }: { text: string; offset?: number }) {
  const words = tokenize(text)
  return (
    <>
      {words.map((segs, i) => (
        <span key={i}>
          <span className="word">
            <span style={{ '--w': i + offset } as React.CSSProperties}>
              {segs.map((s, j) =>
                s.hl ? (
                  <span key={j} className="imp-hl">
                    {s.t}
                  </span>
                ) : (
                  <span key={j}>{s.t}</span>
                ),
              )}
            </span>
          </span>
          {i < words.length - 1 ? ' ' : null}
        </span>
      ))}
    </>
  )
}

/** Encabezado de sección: etiqueta + titular grande; con `intro` en dos columnas (editorial). */
export function Heading({
  eyebrow,
  title,
  intro,
  dark = false,
  as: Tag = 'h2',
  className = '',
  aside,
  center = false,
}: {
  eyebrow?: string | null
  title?: string | null
  intro?: string | null
  dark?: boolean
  as?: 'h1' | 'h2'
  className?: string
  /** Contenido a la derecha (botón "Ver todo", etc.) */
  aside?: React.ReactNode
  center?: boolean
}) {
  if (!eyebrow && !title && !intro && !aside) return null
  const right = intro || aside
  return (
    <div
      className={`mb-12 grid gap-6 sm:mb-16 ${right && !center ? 'lg:grid-cols-12 lg:items-end lg:gap-12' : ''} ${center ? 'mx-auto max-w-3xl text-center' : ''} ${className}`}
    >
      <div className={right && !center ? 'lg:col-span-7' : 'max-w-4xl'}>
        {eyebrow && (
          <Label dark={dark} className={`mb-6 ${center ? 'justify-center' : ''}`}>
            {eyebrow}
          </Label>
        )}
        {title && (
          <Tag className="imp-display text-[2.05rem] sm:text-5xl lg:text-[3.5rem]">
            <Hl text={title} />
          </Tag>
        )}
      </div>
      {right && (
        <div className={center ? '' : 'lg:col-span-5 lg:pb-1.5'}>
          {intro && (
            <p className={`text-base leading-relaxed sm:text-[1.05rem] ${dark ? 'text-white/75' : 'text-muted'}`}>{intro}</p>
          )}
          {aside && <div className={intro ? 'mt-6' : 'lg:flex lg:justify-end'}>{aside}</div>}
        </div>
      )}
    </div>
  )
}

export type BtnVariant = 'blue' | 'white' | 'ghost' | 'outline' | 'navy'

/** Botón recto en mayúsculas; al pasar el mouse, un barrido diagonal cambia el fondo. */
export function Btn({
  link,
  label,
  variant = 'blue',
  className = '',
  arrow = true,
  track,
}: {
  link: Pick<ResolvedLink, 'href' | 'external'> & { kind?: ResolvedLink['kind'] }
  label: string
  variant?: BtnVariant
  className?: string
  arrow?: boolean
  track?: string
}) {
  const wa = link.kind === 'whatsapp'
  const inner = (
    <>
      {wa && <Icon name="whatsapp" className="size-4.5 shrink-0" />}
      <span>{label}</span>
      {arrow && !wa && <Icon name="arrowUpRight" className="imp-btn-arrow size-4 shrink-0" strokeWidth={2.2} />}
    </>
  )
  const cls = `imp-btn imp-btn--${variant} ${className}`
  const data = { 'data-track': track ?? link.kind }
  return link.external ? (
    <a href={link.href} target="_blank" rel="noopener noreferrer" className={cls} {...data}>
      {inner}
    </a>
  ) : (
    <Link href={link.href} className={cls} {...data}>
      {inner}
    </Link>
  )
}

/** Enlace de texto en mayúsculas con flecha ("VER TODO ↗"). */
export function ArrowLink({ href, label, dark = false, className = '' }: { href: string; label: string; dark?: boolean; className?: string }) {
  return (
    <Link href={href} className={`imp-arrow-link ${dark ? 'is-dark' : ''} ${className}`}>
      {label}
      <Icon name="arrowUpRight" className="size-4" strokeWidth={2.2} />
    </Link>
  )
}

/** Trama de puntos (decorativa). Se posiciona con `className`. */
export function Dots({ className = '' }: { className?: string }) {
  return <span aria-hidden className={`imp-dots pointer-events-none absolute ${className}`} />
}

/**
 * Foto cortada en diagonal con una franja azul eléctrica pegada al corte y una línea fina paralela.
 * `edge`: 'left' (corte en el borde izquierdo, para fotos a la derecha) o 'top' (corte arriba, en móvil).
 * El contenedor recibe el tamaño/posición por `className`; en escritorio cambia de 'top' a 'left' con `responsive`.
 */
export function Slice({
  media,
  demo,
  className = '',
  sizes = '100vw',
  priority = false,
  responsive = true,
  edge = 'left',
  tint = true,
  photoClassName = '',
  wipe = false,
  revealOnScroll = false,
}: {
  media?: number | Media | null
  demo?: DemoPhotoKey | null
  className?: string
  sizes?: string
  priority?: boolean
  /** Corte arriba en móvil y a la izquierda desde lg */
  responsive?: boolean
  edge?: 'left' | 'top'
  tint?: boolean
  photoClassName?: string
  /** Entrada con cortina al cargar (portadas) */
  wipe?: boolean
  /** Entrada con cortina al aparecer en pantalla */
  revealOnScroll?: boolean
}) {
  const mode = responsive ? 'is-responsive' : edge === 'top' ? 'is-top' : 'is-left'
  // La cortina va en un contenedor interior: así no recorta la línea fina, que sale del recuadro.
  // (Se observa el contenedor sin recorte: el observador del navegador ignora lo que tiene clip-path vacío.)
  const anim = revealOnScroll ? reveal('fade') : {}
  return (
    <div {...anim} className={`imp-slice ${mode} ${revealOnScroll ? 'imp-reveal-wipe' : ''} ${className}`}>
      <div className={`absolute inset-0 ${wipe ? 'imp-wipe' : ''} ${revealOnScroll ? 'imp-wipe-child' : ''}`}>
        <span aria-hidden className="imp-slice-band absolute inset-0 bg-accent" />
        <div className="imp-slice-photo absolute inset-0 overflow-hidden bg-[#0a1a6e]">
          <Photo media={media} demo={demo} sizes={sizes} priority={priority} className={photoClassName} />
          {tint && <span aria-hidden className="absolute inset-0 bg-[#0a1a6e]/30 mix-blend-multiply" />}
        </div>
      </div>
      <svg aria-hidden className="imp-slice-line pointer-events-none absolute inset-0 h-full w-full overflow-visible" viewBox="0 0 100 100" preserveAspectRatio="none">
        <line className="is-left-line" x1="15" y1="0" x2="-9" y2="100" vectorEffect="non-scaling-stroke" />
        <line className="is-top-line" x1="0" y1="10" x2="100" y2="-8" vectorEffect="non-scaling-stroke" />
      </svg>
    </div>
  )
}

/** Iniciales para tarjetas sin foto (testimonios: clientes reales, nunca con foto de ejemplo). */
export const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0])
    .join('')
    .toUpperCase()

export const pad2 = (n: number) => String(n).padStart(2, '0')
