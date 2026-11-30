// Portadas de C · Confianza.
// - Grande (inicio): banda azul noche con retícula, titular en serifa y un "panel de cumplimiento"
//   vivo: gráfico que se dibuja al cargar, próximos vencimientos calculados desde hoy y asesor asignado.
//   Debajo, banda de confianza con cifras y clientes.
// - Compacta (internas) y `PageHero` (páginas fijas): banda azul con migas de pan y un panel lateral.
import type { ReactNode } from 'react'
import { Breadcrumbs, type Crumb } from '@/components/Breadcrumbs'
import { ButtonLink } from '@/components/ButtonLink'
import { Highlight } from '@/components/Highlight'
import { Icon } from '@/components/Icon'
import { hasMedia } from '@/components/Media'
import { Photo } from '@/components/Photo'
import { deadlineItems } from '@/components/live/deadlines'
import { OfficeStatus } from '@/components/live/OfficeStatus'
import { CountUp } from '@/components/motion/CountUp'
import type { Media } from '@/payload-types'
import { pagePhoto, photoSets, type DemoPhotoKey } from '@/lib/demo-photos'
import { resolveLink } from '@/lib/links'
import { getTestimonials } from '@/lib/payload'
import type { Site } from '@/lib/site'
import { findBlock, type OverrideProps } from '../shared'
import { copy } from './copy'
import { DateTile, StatusChip, deadlineState, departmentBy, linkCtx, serif } from './ui'

// ─── Gráfico del panel ─────────────────────────────────────────────────────────────────────────
const points = [22, 28, 25, 34, 31, 40, 37, 46, 44, 53, 51, 60]

function ComplianceChart({ locale, label }: { locale: string; label: string }) {
  const w = 320
  const h = 80
  const step = w / (points.length - 1)
  const xy = points.map((v, i) => [i * step, h - v] as const)
  const line = xy.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)},${y.toFixed(1)}`).join(' ')
  // Meses: los últimos doce hasta el actual, en el idioma del sitio.
  const now = new Date()
  const months = Array.from({ length: 12 }, (_, i) => {
    const d = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - 11 + i, 1))
    return new Intl.DateTimeFormat(locale, { month: 'short', timeZone: 'UTC' })
      .format(d)
      .replace('.', '')
  })
  const [lx, ly] = xy[xy.length - 1]
  return (
    <figure className="relative">
      <figcaption className="sr-only">{label}</figcaption>
      <svg viewBox={`0 0 ${w} ${h}`} className="block h-auto w-full overflow-visible" aria-hidden>
        <defs>
          <linearGradient id="cz-fill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#1f4fd1" stopOpacity="0.22" />
            <stop offset="1" stopColor="#1f4fd1" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0.2, 0.45, 0.7, 0.95].map((y) => (
          <line key={y} x1="0" x2={w} y1={h * y} y2={h * y} stroke="#e2e7ef" strokeWidth="1" />
        ))}
        <path className="cz-area" d={`${line} L${w},${h} L0,${h} Z`} fill="url(#cz-fill)" />
        <path
          className="cz-draw"
          d={line}
          pathLength={1}
          fill="none"
          stroke="#1f4fd1"
          strokeWidth="2.25"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
      </svg>
      <span
        className="cz-dot absolute size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent ring-4 ring-accent/15"
        style={{ left: `${(lx / w) * 100}%`, top: `${(ly / h) * 100}%` }}
        aria-hidden
      />
      <div
        className="mt-2 flex justify-between text-[0.62rem] font-medium tracking-wide text-muted uppercase"
        aria-hidden
      >
        {months
          .filter((_, i) => i % 3 === 2)
          .map((m, i) => (
            <span key={i}>{m}</span>
          ))}
      </div>
    </figure>
  )
}

/** Panel de cumplimiento de la portada (o la foto de la portada, si el panel trae una). */
function Dashboard({ block, site }: { block: OverrideProps<'hero'>['block']; site: Site }) {
  const t = copy(site.locale)
  const items = deadlineItems(site, 3)
  const next = items[0]
  const advisorArea = departmentBy(site, 'tax')?.name ?? site.serviceLinks[0]?.label ?? ''
  const tone = { urgent: 'bg-amber-500', soon: 'bg-accent', scheduled: 'bg-[#9aa6bb]' }
  return (
    <div className="relative mx-auto w-full max-w-[560px] pb-16 sm:pb-40 lg:mr-0 lg:ml-auto">
      {hasMedia(block.image) ? (
        <div className="cz-rise relative aspect-[4/3] overflow-hidden rounded-card shadow-2xl ring-1 ring-white/10 sm:ml-auto sm:w-[88%]">
          <Photo media={block.image} size="card" priority sizes="(min-width: 1024px) 40vw, 90vw" />
        </div>
      ) : (
        <div className="cz-rise rounded-card bg-white p-5 text-ink shadow-[0_40px_80px_-30px_rgba(0,0,0,0.65)] sm:ml-auto sm:w-[88%] sm:p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[0.68rem] font-semibold tracking-[0.12em] text-muted uppercase">
                {t.panel}
              </p>
              <p className={`${serif} mt-1.5 text-[1.4rem] leading-tight sm:text-[1.55rem]`}>
                {t.panelTitle}
              </p>
            </div>
            <StatusChip state="ok">{t.inOrder}</StatusChip>
          </div>
          <dl className="mt-5 grid grid-cols-3 divide-x divide-line rounded-card-sm border border-line">
            {[
              [t.obligations, t.upToDate],
              [t.statements, t.delivered],
              [t.nextDeadline, next ? `${next.day} ${next.month}` : '—'],
            ].map(([k, v]) => (
              <div key={k} className="flex flex-col px-3 py-2.5">
                <dt className="order-2 mt-0.5 text-[0.62rem] leading-tight text-muted">{k}</dt>
                <dd className="order-1 text-[0.82rem] font-semibold whitespace-nowrap tabular-nums">
                  {v}
                </dd>
              </div>
            ))}
          </dl>
          <div className="mt-5 flex items-baseline justify-between text-[0.68rem] text-muted">
            <span className="font-semibold text-ink">{t.chartLabel}</span>
            <span>{t.illustrative}</span>
          </div>
          <div className="mt-3">
            <ComplianceChart locale={site.locale} label={t.chartLabel} />
          </div>
        </div>
      )}

      {items.length > 0 && (
        <div className="cz-rise cz-rise-2 relative mt-4 w-full rounded-card bg-white p-4 text-ink shadow-[0_30px_60px_-25px_rgba(0,0,0,0.6)] sm:absolute sm:bottom-0 sm:left-0 sm:mt-0 sm:w-[20.5rem] lg:-left-10">
          <p className="flex items-center justify-between gap-2 text-xs font-semibold">
            <span className="flex items-center gap-2">
              <Icon name="calendar" className="size-4 text-accent" />{' '}
              {site.dict.tools.calendarTitle}
            </span>
            <span className="soft-pulse size-1.5 rounded-full bg-emerald-500" aria-hidden />
          </p>
          <ul className="mt-3 divide-y divide-line">
            {items.map((d) => (
              <li key={d.key} className="flex items-center gap-3 py-2 first:pt-0 last:pb-0">
                <DateTile d={d} size="sm" />
                <span className="min-w-0 flex-1">
                  <span className="block text-[0.78rem] leading-snug font-semibold">{d.title}</span>
                  <span className="mt-0.5 flex items-center gap-1.5 text-[0.7rem] text-muted">
                    <span
                      className={`size-1.5 rounded-full ${tone[deadlineState(d)]}`}
                      aria-hidden
                    />
                    {d.left} · {d.areaLabel}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="cz-rise cz-rise-3 absolute right-2 bottom-0 flex items-center gap-3 rounded-card bg-accent py-2.5 pr-5 pl-2.5 text-white shadow-xl sm:right-0 lg:-right-4">
        <span className="relative size-11 shrink-0">
          <span className="relative block size-11 overflow-hidden rounded-full ring-2 ring-white/30">
            <Photo demo={photoSets.advisors[0]} alt="" sizes="44px" />
          </span>
          <span
            className="absolute right-0 bottom-0 size-3 rounded-full bg-emerald-400 ring-2 ring-accent"
            aria-hidden
          />
        </span>
        <span>
          <span className="block text-[0.68rem] text-white/75">{t.advisor}</span>
          <span className="block text-sm font-semibold">{advisorArea}</span>
        </span>
      </div>
    </div>
  )
}

/** Banda bajo la portada: cifras (con conteo) y clientes. */
async function TrustBand({
  site,
  blocks,
}: {
  site: Site
  blocks: OverrideProps<'hero'>['blocks']
}) {
  const stats = findBlock(blocks, 'stats')
  const clients = (await getTestimonials(site.locale))
    .map((t) => t.company)
    .filter((c): c is string => !!c)
  if (!stats?.items?.length && !clients.length) return null
  const t = copy(site.locale)
  return (
    <section className="border-b border-line bg-white">
      <div className="container-site">
        {stats?.items && stats.items.length > 0 && (
          <dl className="grid grid-cols-2 lg:grid-cols-4">
            {stats.items.slice(0, 4).map((s, i) => (
              <div
                key={s.id ?? i}
                className={`flex flex-col border-line py-7 sm:py-8 lg:border-r lg:px-8 lg:first:pl-0 lg:last:border-r-0 ${i % 2 === 0 ? 'border-r pr-4' : 'pl-5 lg:pl-8'} ${i < 2 ? 'border-b lg:border-b-0' : ''}`}
              >
                <dt className="order-2 mt-1 text-sm text-muted">{s.label}</dt>
                <dd className={`${serif} text-[2rem] text-ink sm:text-4xl`}>
                  <CountUp value={s.value} />
                </dd>
              </div>
            ))}
          </dl>
        )}
        {clients.length > 0 && (
          <div className="flex flex-col gap-3 border-t border-line py-6 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-10">
            <p className="text-[0.68rem] font-semibold tracking-[0.14em] text-muted uppercase">
              {t.trustedBy}
            </p>
            {clients.map((c) => (
              <span key={c} className={`${serif} text-lg text-ink/60 sm:text-xl`}>
                {c}
              </span>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

// ─── Portada compacta / páginas fijas ─────────────────────────────────────────────────────────
/**
 * Banda azul noche para páginas internas: migas de pan, titular, introducción y acciones a la
 * izquierda; a la derecha, un panel (foto con ficha flotante, resumen de cifras…).
 */
export function PageHero({
  crumbs,
  eyebrow,
  title,
  intro,
  actions,
  aside,
  children,
}: {
  crumbs?: Crumb[]
  eyebrow?: ReactNode
  title: string
  intro?: string | null
  actions?: ReactNode
  aside?: ReactNode
  children?: ReactNode
}) {
  return (
    <section className="on-dark grid-lines relative overflow-hidden bg-ink text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-48 right-[-12%] size-[620px] rounded-full bg-[radial-gradient(closest-side,rgba(31,79,209,0.4),transparent)]"
      />
      <div
        className={`container-site relative grid gap-12 pt-28 pb-14 sm:pt-36 sm:pb-20 ${aside ? 'lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-16' : ''}`}
      >
        <div className="stagger-in min-w-0">
          {crumbs && <Breadcrumbs items={crumbs} />}
          {eyebrow && <p className="pill-label-dark mb-6">{eyebrow}</p>}
          <h1
            className={`${serif} text-[2.35rem] leading-[1.08] text-balance sm:text-5xl lg:text-[3.35rem]`}
          >
            <Highlight text={title} dark />
          </h1>
          {intro && (
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg">
              {intro}
            </p>
          )}
          {actions && <div className="mt-9 flex flex-wrap items-center gap-3">{actions}</div>}
          {children}
        </div>
        {aside && <div className="cz-rise min-w-0">{aside}</div>}
      </div>
    </section>
  )
}

/** Foto enmarcada con una ficha flotante (para el panel lateral de las portadas internas). */
export function HeroPhoto({
  media,
  demo,
  card,
}: {
  media?: number | Media | null
  demo?: DemoPhotoKey
  card?: ReactNode
}) {
  return (
    <div className={`relative ${card ? 'pb-10 sm:pb-12' : ''}`}>
      <div className="relative aspect-[16/10] overflow-hidden rounded-card ring-1 ring-white/15 sm:aspect-[4/3]">
        <Photo
          media={media}
          demo={demo}
          size="card"
          priority
          sizes="(min-width: 1024px) 38vw, 100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-transparent" />
      </div>
      {card && (
        <div className="cz-rise cz-rise-2 absolute bottom-0 left-4 max-w-[calc(100%-2rem)] rounded-card bg-white p-4 text-ink shadow-[0_30px_60px_-25px_rgba(0,0,0,0.6)] sm:-left-8 sm:p-5">
          {card}
        </div>
      )}
    </div>
  )
}

/** Ficha de cifras (dos o tres valores) para el panel lateral. */
export function KpiCard({ items }: { items: { value: string; label: string }[] }) {
  return (
    <dl className="grid auto-cols-fr grid-flow-col divide-x divide-line">
      {items.map((k) => (
        <div key={k.label} className="flex flex-col px-4 first:pl-0 last:pr-0">
          <dt className="order-2 mt-1 max-w-[9rem] text-[0.7rem] leading-snug text-muted">
            {k.label}
          </dt>
          <dd className={`${serif} text-2xl text-ink tabular-nums sm:text-[1.7rem]`}>{k.value}</dd>
        </div>
      ))}
    </dl>
  )
}

// ─── Bloque "hero" ─────────────────────────────────────────────────────────────────────────────
export async function ConfianzaHero({
  block,
  site,
  blocks,
  breadcrumbs,
  page,
}: OverrideProps<'hero'>) {
  const primary = resolveLink(block.primary, linkCtx(site))
  const secondary = resolveLink(block.secondary, linkCtx(site))
  const actions = (primary || secondary) && (
    <>
      {primary && (
        <ButtonLink link={primary} label={primary.label || site.dict.nav.book} arrow={false} />
      )}
      {secondary && (
        <ButtonLink
          link={secondary}
          label={secondary.label || site.dict.common.learnMore}
          variant="glass"
          arrow={false}
        />
      )}
    </>
  )

  if (block.size === 'compact') {
    const stats = findBlock(blocks, 'stats')
    const kpis = (stats?.items ?? []).filter((s) => /\d/.test(s.value)).slice(0, 2)
    return (
      <PageHero
        crumbs={breadcrumbs}
        eyebrow={block.eyebrow}
        title={block.title}
        intro={block.subtitle}
        actions={actions}
        aside={
          <HeroPhoto
            media={block.image}
            demo={pagePhoto[page]}
            card={kpis.length ? <KpiCard items={kpis} /> : undefined}
          />
        }
      />
    )
  }

  return (
    <>
      <section className="on-dark grid-lines relative overflow-hidden bg-ink text-white">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-40 right-[-10%] size-[680px] rounded-full bg-[radial-gradient(closest-side,rgba(31,79,209,0.45),transparent)]"
        />
        <div className="container-site relative grid items-center gap-14 pt-28 pb-16 sm:pt-36 lg:grid-cols-[1fr_1fr] lg:gap-10 lg:pt-40 lg:pb-24">
          <div className="stagger-in">
            {breadcrumbs && <Breadcrumbs items={breadcrumbs} />}
            {block.eyebrow && <p className="pill-label-dark mb-6">{block.eyebrow}</p>}
            <h1
              className={`${serif} text-[2.6rem] leading-[1.05] text-balance sm:text-6xl lg:text-[4rem]`}
            >
              <Highlight text={block.title} dark />
            </h1>
            {block.subtitle && (
              <p className="mt-6 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">
                {block.subtitle}
              </p>
            )}
            {actions && <div className="mt-9 flex flex-wrap gap-3">{actions}</div>}
            <p className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/10 pt-6 text-[0.8rem] text-white/60">
              <OfficeStatus t={site.dict.tools} locale={site.locale} className="text-white/80" />
              {site.settings.officeName && (
                <span className="inline-flex items-center gap-2">
                  <Icon name="pin" className="size-4 text-[#9db7ff]" />
                  {site.settings.officeName}
                </span>
              )}
            </p>
          </div>
          <Dashboard block={block} site={site} />
        </div>
      </section>
      <TrustBand site={site} blocks={blocks} />
    </>
  )
}
