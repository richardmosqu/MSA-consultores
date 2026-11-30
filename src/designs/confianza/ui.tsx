// Piezas comunes de C · Confianza: tipografía, encabezados de sección, ritmo de fondos y pequeños
// componentes (fechas, iniciales, fichas de estado) que comparten bloques, páginas y pie.
import Link from 'next/link'
import type { ReactNode } from 'react'
import { Highlight } from '@/components/Highlight'
import { Icon } from '@/components/Icon'
import { reveal } from '@/components/motion/reveal'
import type { DeadlineItem } from '@/components/live/deadlines'
import type { DemoPhotoKey } from '@/lib/demo-photos'
import type { Site } from '@/lib/site'
import type { Block, OverrideProps } from '../types'

/** Titulares: Source Serif 4 seminegrita. */
export const serif = 'font-display font-semibold tracking-[-0.02em]'

export const linkCtx = (site: Site) => ({
  settings: site.settings,
  locale: site.locale,
  whatsappMessage: site.whatsappMessage,
})

export const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0])
    .join('')
    .toUpperCase()

export const fmt = (text: string, values: Record<string, string | number>) =>
  text.replace(/\{(\w+)\}/g, (_, k: string) => String(values[k] ?? ''))

// ─── Ritmo de fondos ───────────────────────────────────────────────────────────────────────────
// Cada bloque se pinta en blanco, gris frío o azul noche. Si dos bandas seguidas comparten tono,
// la segunda lleva un filete superior para separarlas sin añadir ruido.
export type Tone = 'white' | 'surface' | 'navy'

const hasLargeHero = (blocks: Block[]) =>
  blocks.some((b) => b.blockType === 'hero' && b.size !== 'compact')

export function toneOf(block: Block, blocks: Block[]): Tone | null {
  switch (block.blockType) {
    case 'hero':
    case 'departments':
    case 'cta':
      return 'navy'
    case 'highlights':
      return 'white'
    case 'stats':
      return hasLargeHero(blocks) ? null : 'white'
    default:
      return block.theme === 'mist' ? 'surface' : block.theme === 'dark' ? 'navy' : 'white'
  }
}

export const toneClass: Record<Tone, string> = {
  white: 'bg-white',
  surface: 'bg-surface',
  navy: 'on-dark grid-lines bg-ink text-white',
}

/** Clases de la banda de un bloque (fondo + filete si repite el tono anterior). */
export function band({
  block,
  blocks,
  index,
}: Pick<OverrideProps<'cta'>, 'blocks' | 'index'> & { block: Block }) {
  const tone = toneOf(block, blocks) ?? 'white'
  let prev: Tone | null = null
  for (let i = index - 1; i >= 0 && !prev; i--) prev = toneOf(blocks[i], blocks)
  return {
    tone,
    dark: tone === 'navy',
    className: `${toneClass[tone]} ${prev === tone && tone !== 'navy' ? 'border-t border-line' : ''}`,
  }
}

/** Hay una portada grande en la página (las cifras ya se muestran bajo ella). */
export { hasLargeHero }

// ─── Encabezados ───────────────────────────────────────────────────────────────────────────────
export function Eyebrow({
  children,
  dark = false,
  className = '',
}: {
  children: ReactNode
  dark?: boolean
  className?: string
}) {
  return <p className={`${dark ? 'pill-label-dark' : 'pill-label'} ${className}`}>{children}</p>
}

/**
 * Encabezado de sección: etiqueta con filete, titular en serifa e introducción.
 * `split`: titular a la izquierda e intro a la derecha (escritorio).
 */
export function SectionHead({
  eyebrow,
  title,
  intro,
  dark = false,
  layout = 'split',
  aside,
  className = '',
}: {
  eyebrow?: string | null
  title?: string | null
  intro?: string | null
  dark?: boolean
  layout?: 'split' | 'stack'
  aside?: ReactNode
  className?: string
}) {
  if (!eyebrow && !title && !intro && !aside) return null
  const split = layout === 'split' && (intro || aside)
  return (
    <div
      className={`mb-10 sm:mb-14 ${split ? 'grid gap-6 lg:grid-cols-[1.1fr_1fr] lg:items-end lg:gap-16' : 'max-w-3xl'} ${className}`}
    >
      <div {...reveal('up')}>
        {eyebrow && (
          <Eyebrow dark={dark} className="mb-5">
            {eyebrow}
          </Eyebrow>
        )}
        {title && (
          <h2
            className={`${serif} text-[2rem] leading-[1.1] sm:text-[2.75rem] ${dark ? 'text-white' : 'text-ink'}`}
          >
            <Highlight text={title} dark={dark} />
          </h2>
        )}
        {!split && intro && (
          <p
            className={`mt-5 text-base leading-relaxed sm:text-lg ${dark ? 'text-white/70' : 'text-muted'}`}
          >
            {intro}
          </p>
        )}
      </div>
      {split && (
        <div {...reveal('up', 1)} className={`lg:pb-1 ${intro ? '' : 'lg:flex lg:justify-end'}`}>
          {intro && (
            <p
              className={`text-base leading-relaxed sm:text-lg ${dark ? 'text-white/70' : 'text-muted'}`}
            >
              {intro}
            </p>
          )}
          {aside}
        </div>
      )}
    </div>
  )
}

/** Enlace de texto con flecha ("Ver todas las publicaciones →"). */
export function TextLink({
  href,
  children,
  dark = false,
  className = '',
}: {
  href: string
  children: ReactNode
  dark?: boolean
  className?: string
}) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-2 text-sm font-semibold ${dark ? 'text-[#9db7ff] hover:text-white' : 'text-accent hover:text-accent-2'} ${className}`}
    >
      {children}
      <Icon name="arrow" className="size-4 transition group-hover:translate-x-1" />
    </Link>
  )
}

// ─── Vencimientos ──────────────────────────────────────────────────────────────────────────────
export type DeadlineState = 'urgent' | 'soon' | 'scheduled'
export const deadlineState = (d: DeadlineItem): DeadlineState =>
  d.daysLeft <= 7 ? 'urgent' : d.daysLeft <= 30 ? 'soon' : 'scheduled'

const chip: Record<DeadlineState, string> = {
  urgent: 'bg-amber-50 text-amber-800 ring-amber-200',
  soon: 'bg-accent-soft text-accent ring-[#c9d6f6]',
  scheduled: 'bg-surface text-muted ring-line',
}

export function StatusChip({
  state,
  children,
  className = '',
}: {
  state: DeadlineState | 'ok'
  children: ReactNode
  className?: string
}) {
  const cls = state === 'ok' ? 'bg-emerald-50 text-emerald-800 ring-emerald-200' : chip[state]
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[0.68rem] font-semibold whitespace-nowrap ring-1 ring-inset ${cls} ${className}`}
    >
      <span className="size-1.5 rounded-full bg-current opacity-80" aria-hidden />
      {children}
    </span>
  )
}

/** Fecha compacta "15 / DIC" para tablas y tarjetas. */
export function DateTile({
  d,
  size = 'md',
  className = '',
}: {
  d: DeadlineItem
  size?: 'sm' | 'md'
  className?: string
}) {
  return (
    <time
      dateTime={d.date}
      className={`grid shrink-0 place-items-center rounded-ui bg-white text-center ring-1 ring-line ${size === 'sm' ? 'w-11 py-1' : 'w-14 py-1.5'} ${className}`}
    >
      <span
        className={`${serif} leading-none text-ink tabular-nums ${size === 'sm' ? 'text-base' : 'text-xl'}`}
      >
        {d.day}
      </span>
      <span className="mt-0.5 text-[0.6rem] font-semibold tracking-[0.08em] text-muted uppercase">
        {d.month}
      </span>
    </time>
  )
}

// ─── Fotos por sector (bloque de sectores, por posición) ─────────────────────────────────────
export const sectorPhotos: DemoPhotoKey[] = [
  'port',
  'construction',
  'cargo-ship',
  'office-open',
  'warehouse',
  'consult-laptop',
]

/** Departamento de la firma por ícono (p. ej., 'tax' → Fiscal y Tributario). */
export const departmentBy = (site: Site, icon: string) =>
  (site.settings.departments ?? []).find((d) => d.icon === icon)

/** Minutos de lectura aproximados de un contenido Lexical. */
export function readingMinutes(content: unknown) {
  let words = 0
  const walk = (n: unknown) => {
    if (!n || typeof n !== 'object') return
    const node = n as { text?: unknown; children?: unknown[]; root?: unknown }
    if (typeof node.text === 'string') words += node.text.split(/\s+/).filter(Boolean).length
    if (node.root) walk(node.root)
    node.children?.forEach(walk)
  }
  walk(content)
  return Math.max(1, Math.round(words / 200))
}

export const formatDate = (
  iso: string | null | undefined,
  locale: string,
  opts: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'long', year: 'numeric' },
) =>
  iso
    ? new Intl.DateTimeFormat(locale, { timeZone: 'America/Panama', ...opts }).format(new Date(iso))
    : null
