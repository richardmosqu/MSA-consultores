// Propuesta C · Confianza — firma de asesoría financiera: portada azul noche con retícula fina y un
// "panel de cumplimiento" (resumen, vencimientos, asesor asignado), banda de confianza con cifras y
// clientes, soluciones por etapa de la empresa, servicios en tarjetas con borde fino, actualidad
// fiscal, testimonios y cierre. Titulares en serifa, grises fríos, azul rey de MSA como acento.
import Link from 'next/link'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { ButtonLink } from '@/components/ButtonLink'
import { Highlight } from '@/components/Highlight'
import { Icon } from '@/components/Icon'
import { MediaImage, hasMedia } from '@/components/Media'
import { PostCard } from '@/components/Cards'
import { href } from '@/i18n/config'
import { bookingLink, resolveLink } from '@/lib/links'
import { getPosts, getServices, getTestimonials } from '@/lib/payload'
import { NeedsExplorer } from '../NeedsExplorer'
import { needs } from '../needs'
import { findBlock, needsData, type OverrideProps } from '../shared'

const ctx = (site: OverrideProps<'hero'>['site']) => ({
  settings: site.settings,
  locale: site.locale,
  whatsappMessage: site.whatsappMessage,
})

const serif = 'font-display font-semibold tracking-[-0.02em]'

/** Mini gráfico de área (decorativo) para el panel de la portada. */
function AreaChart() {
  const pts = [18, 26, 22, 34, 30, 42, 38, 50, 47, 58, 55, 66]
  const w = 300
  const h = 90
  const step = w / (pts.length - 1)
  const line = pts.map((v, i) => `${i ? 'L' : 'M'}${(i * step).toFixed(1)},${(h - v).toFixed(1)}`).join(' ')
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="h-24 w-full" aria-hidden preserveAspectRatio="none">
      <defs>
        <linearGradient id="cz-fill" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#1f4fd1" stopOpacity="0.25" />
          <stop offset="1" stopColor="#1f4fd1" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[0.25, 0.5, 0.75].map((y) => (
        <line key={y} x1="0" x2={w} y1={h * y} y2={h * y} stroke="#e2e7ef" strokeWidth="1" />
      ))}
      <path d={`${line} L${w},${h} L0,${h} Z`} fill="url(#cz-fill)" />
      <path d={line} fill="none" stroke="#1f4fd1" strokeWidth="2.5" strokeLinejoin="round" />
    </svg>
  )
}

const status = {
  ok: 'bg-emerald-50 text-emerald-700',
  review: 'bg-accent-soft text-accent',
  pending: 'bg-amber-50 text-amber-700',
}

/** "Panel de cumplimiento": lo que el cliente gana con MSA, en lenguaje de tablero financiero. */
function Dashboard({ block }: { block: OverrideProps<'hero'>['block'] }) {
  return (
    <div className="relative mx-auto w-full max-w-[520px] pb-14 sm:pb-32 lg:ml-12">
      {hasMedia(block.image) ? (
        <div className="relative aspect-[4/3] overflow-hidden rounded-card shadow-2xl ring-1 ring-white/10">
          <MediaImage media={block.image} size="card" priority sizes="(min-width: 1024px) 40vw, 90vw" />
        </div>
      ) : (
        <div className="rounded-card bg-white p-6 text-ink shadow-[0_40px_80px_-30px_rgba(0,0,0,0.6)]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-muted">Panel de cumplimiento</p>
              <p className={`${serif} mt-1 text-2xl`}>Tu empresa, al día</p>
            </div>
            <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">● En orden</span>
          </div>
          <div className="mt-5">
            <AreaChart />
          </div>
          <div className="mt-4 grid grid-cols-3 divide-x divide-line rounded-card-sm border border-line text-center">
            {[
              ['Obligaciones', 'Al día'],
              ['Estados financieros', 'Entregados'],
              ['Próxima revisión', 'Martes'],
            ].map(([k, v]) => (
              <div key={k} className="px-2 py-3">
                <p className="text-[0.68rem] text-muted">{k}</p>
                <p className="mt-0.5 text-sm font-semibold">{v}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="relative mt-4 w-full rounded-card bg-white p-4 text-ink shadow-[0_30px_60px_-25px_rgba(0,0,0,0.6)] sm:absolute sm:bottom-0 sm:-left-20 sm:mt-0 sm:w-60">
        <p className="flex items-center gap-2 text-xs font-semibold">
          <Icon name="calendar" className="size-4 text-accent" /> Próximos vencimientos
        </p>
        <ul className="mt-3 space-y-2 text-[0.8rem]">
          {(
            [
              ['ITBMS mensual', 'Presentado', 'ok'],
              ['Planilla SIPE', 'En revisión', 'review'],
              ['Declaración de renta', 'Pendiente', 'pending'],
            ] as const
          ).map(([k, v, t]) => (
            <li key={k} className="flex items-center justify-between gap-3">
              {k}
              <span className={`rounded-full px-2 py-0.5 text-[0.68rem] font-semibold ${status[t]}`}>{v}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="absolute right-2 bottom-0 flex items-center gap-3 rounded-card bg-accent px-4 py-3 text-white shadow-xl sm:-right-6">
        <span className="grid size-9 place-items-center rounded-full bg-white/15 text-sm font-semibold">MS</span>
        <div>
          <p className="text-[0.68rem] text-white/70">Tu asesor asignado</p>
          <p className="text-sm font-semibold">Fiscal y Tributario</p>
        </div>
      </div>
    </div>
  )
}

export async function ConfianzaHero({ block, site, blocks, breadcrumbs }: OverrideProps<'hero'>) {
  const primary = resolveLink(block.primary, ctx(site))
  const secondary = resolveLink(block.secondary, ctx(site))
  const large = block.size !== 'compact'
  const stats = large ? findBlock(blocks, 'stats') : undefined
  const clients = large
    ? (await getTestimonials(site.locale)).map((t) => t.company).filter((c): c is string => !!c)
    : []

  return (
    <>
      <section className="on-dark grid-lines relative overflow-hidden bg-ink text-white">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-40 right-[-10%] size-[640px] rounded-full bg-[radial-gradient(closest-side,rgba(31,79,209,0.45),transparent)]"
        />
        <div
          className={`container-site relative grid items-center gap-14 ${large ? 'pt-32 pb-20 lg:grid-cols-[1.05fr_1fr] lg:pt-40 lg:pb-24' : 'pt-32 pb-14 sm:pt-40'}`}
        >
          <div className="animate-rise">
            {breadcrumbs && <Breadcrumbs items={breadcrumbs} />}
            {block.eyebrow && <p className="pill-label-dark mb-6">{block.eyebrow}</p>}
            <h1 className={`${serif} ${large ? 'text-[2.7rem] leading-[1.06] sm:text-6xl lg:text-[4rem]' : 'text-4xl leading-tight sm:text-5xl'}`}>
              <Highlight text={block.title} dark />
            </h1>
            {block.subtitle && <p className="mt-6 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">{block.subtitle}</p>}
            {(primary || secondary) && (
              <div className="mt-9 flex flex-wrap gap-3">
                {primary && <ButtonLink link={primary} label={primary.label || site.dict.nav.book} arrow={false} />}
                {secondary && (
                  <ButtonLink link={secondary} label={secondary.label || site.dict.common.learnMore} variant="glass" arrow={false} />
                )}
              </div>
            )}
          </div>
          {large && <Dashboard block={block} />}
        </div>
      </section>

      {stats?.items && stats.items.length > 0 && (
        <section className="border-b border-line bg-white">
          <div className="container-site">
            <dl className="grid grid-cols-2 lg:grid-cols-4">
              {stats.items.slice(0, 4).map((s, i) => (
                <div key={s.id ?? i} className="flex flex-col border-line py-8 pr-6 lg:border-r lg:pl-8 lg:first:pl-0 lg:last:border-r-0">
                  <dt className="order-2 mt-1 text-sm text-muted">{s.label}</dt>
                  <dd className={`${serif} text-4xl text-ink`}>{s.value}</dd>
                </div>
              ))}
            </dl>
            {clients.length > 0 && (
              <div className="flex flex-wrap items-center gap-x-10 gap-y-3 border-t border-line py-6">
                <p className="text-xs font-semibold tracking-[0.14em] text-muted uppercase">Confían en nosotros</p>
                {clients.map((c) => (
                  <span key={c} className={`${serif} text-xl text-ink/55`}>
                    {c}
                  </span>
                ))}
              </div>
            )}
          </div>
        </section>
      )}
    </>
  )
}

/** Soluciones según la etapa de la empresa (pestañas → servicios recomendados y agenda). */
export function ConfianzaHighlights({ site }: OverrideProps<'highlights'>) {
  const { services, booking } = needsData(site)
  return (
    <section className="bg-surface py-16 sm:py-24">
      <div className="container-site">
        <div className="mb-10 grid gap-6 lg:grid-cols-2 lg:items-end">
          <div>
            <p className="pill-label mb-5">Soluciones por etapa</p>
            <h2 className={`${serif} text-[2.2rem] leading-[1.1] text-ink sm:text-5xl`}>
              ¿En qué etapa está <Highlight text="*tu empresa*" />?
            </h2>
          </div>
          <p className="text-lg leading-relaxed text-muted">
            Cuéntanos dónde estás y te mostramos qué áreas te conviene activar primero y con quién agendar.
          </p>
        </div>
        <NeedsExplorer needs={needs} services={services} booking={booking} variant="confianza" />
      </div>
    </section>
  )
}

export function ConfianzaStats() {
  // Las cifras ya aparecen en la banda de confianza bajo la portada.
  return null
}

export async function ConfianzaServices({ block, site }: OverrideProps<'servicesGrid'>) {
  const services = await getServices(site.locale, { onlyFeatured: !!block.onlyFeatured })
  return (
    <section className="py-16 sm:py-24">
      <div className="container-site">
        <div className="mb-12 grid gap-6 lg:grid-cols-2 lg:items-end">
          <div>
            {block.eyebrow && <p className="pill-label mb-5">{block.eyebrow}</p>}
            <h2 className={`${serif} text-[2.1rem] leading-[1.1] text-ink sm:text-5xl`}>
              <Highlight text={block.title} />
            </h2>
          </div>
          {block.intro && <p className="text-lg leading-relaxed text-muted">{block.intro}</p>}
        </div>
        <div className="grid border-t border-l border-line sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <Link
              key={s.id}
              href={href(site.locale, 'servicios', s.slug ?? '')}
              className="group relative flex min-h-[260px] flex-col border-r border-b border-line bg-white p-7 transition hover:bg-ink hover:text-white"
            >
              <span className="absolute top-0 left-0 h-[3px] w-0 bg-accent transition-all duration-300 group-hover:w-full" />
              <div className="flex items-start justify-between">
                <span className="grid size-11 place-items-center rounded-ui bg-accent-soft text-accent group-hover:bg-white/10 group-hover:text-white">
                  <Icon name={s.icon ?? 'shield'} className="size-5" />
                </span>
                <span className="text-xs font-semibold text-muted tabular-nums group-hover:text-white/50">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>
              <h3 className={`${serif} mt-8 text-[1.35rem] leading-snug text-ink group-hover:text-white`}>{s.title}</h3>
              {s.summary && (
                <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted group-hover:text-white/70">{s.summary}</p>
              )}
              <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-accent group-hover:text-[#9db7ff]">
                Ver servicio <Icon name="arrow" className="size-4 transition group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
          <Link
            href={href(site.locale, 'servicios')}
            className="group flex min-h-[260px] flex-col justify-between border-r border-b border-line bg-accent p-7 text-white"
          >
            <span className={`${serif} text-2xl leading-snug`}>Todos los servicios</span>
            <Icon name="arrow" className="size-6 transition group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  )
}

export function ConfianzaDepartments({ block, site }: OverrideProps<'departments'>) {
  const departments = site.settings.departments ?? []
  if (!departments.length) return null
  return (
    <section id="agendar" className="on-dark grid-lines bg-ink text-white">
      <div className="container-site grid gap-10 py-16 sm:py-20 lg:grid-cols-[1fr_1.4fr] lg:items-center">
        <div>
          {block.eyebrow && <p className="pill-label-dark mb-5">{block.eyebrow}</p>}
          <h2 className={`${serif} text-3xl leading-tight sm:text-[2.6rem]`}>
            <Highlight text={block.title} dark />
          </h2>
          {block.intro && <p className="mt-4 text-lg text-white/70">{block.intro}</p>}
        </div>
        <ul className="grid gap-px overflow-hidden rounded-card bg-white/10 sm:grid-cols-2">
          {departments.map((d, i) => {
            const l = bookingLink(site.settings, site.locale, d.bookingUrl)
            return (
              <li key={d.id ?? i}>
                <a
                  href={l.href}
                  {...(l.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="group flex h-full items-center gap-4 bg-ink px-5 py-5 transition hover:bg-[#12305c]"
                >
                  <span className="grid size-10 place-items-center rounded-ui bg-white/10 text-[#9db7ff]">
                    <Icon name={d.icon ?? 'shield'} className="size-5" />
                  </span>
                  <span className="flex-1 font-medium">{d.name}</span>
                  <Icon name="arrow" className="size-4 text-white/50 transition group-hover:translate-x-1 group-hover:text-white" />
                </a>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

export async function ConfianzaTestimonials({ block, site }: OverrideProps<'testimonials'>) {
  const chosen = (block.items ?? []).filter((t) => typeof t === 'object')
  const items = chosen.length ? chosen : await getTestimonials(site.locale)
  if (!items.length) return null
  return (
    <section className="bg-surface py-16 sm:py-24">
      <div className="container-site">
        {block.eyebrow && <p className="pill-label mb-5">{block.eyebrow}</p>}
        <h2 className={`${serif} mb-12 max-w-2xl text-[2.1rem] leading-[1.1] text-ink sm:text-5xl`}>
          <Highlight text={block.title} />
        </h2>
        <div className="grid gap-5 lg:grid-cols-2">
          {items.map((t) =>
            typeof t === 'object' ? (
              <figure key={t.id} className="flex flex-col rounded-card border border-line bg-white p-8 sm:p-10">
                <span className={`${serif} text-6xl leading-none text-accent`}>“</span>
                <blockquote className={`${serif} -mt-4 text-xl leading-relaxed font-normal text-ink sm:text-[1.35rem]`}>
                  {t.quote}
                </blockquote>
                <figcaption className="mt-auto flex items-center gap-3 border-t border-line pt-6">
                  <span className="grid size-11 place-items-center rounded-full bg-ink text-sm font-semibold text-white">
                    {t.author
                      .split(' ')
                      .map((p) => p[0])
                      .slice(0, 2)
                      .join('')}
                  </span>
                  <span>
                    <span className="block font-semibold text-ink">{t.author}</span>
                    <span className="block text-sm text-muted">{t.company}</span>
                  </span>
                </figcaption>
              </figure>
            ) : null,
          )}
        </div>
      </div>
    </section>
  )
}

// Ejemplos con los temas que MSA ya publica en Instagram, mientras no haya artículos en el blog.
const insightExamples = [
  { tag: 'Alerta fiscal', title: '¿Superas los B/. 36,000 anuales? Lo que cambia con la factura electrónica' },
  { tag: 'Cumplimiento', title: 'Informe 03 de la DGI y planilla SIPE: cómo se relacionan y cuándo se presentan' },
  { tag: 'Laboral', title: '¿Tu empresa trabaja en días feriados? Recargos y excepciones según la ley' },
]

export async function ConfianzaInsights({ block, site }: OverrideProps<'latestPosts'>) {
  const posts = await getPosts(site.locale, { category: block.category ?? 'all', limit: 3 })
  return (
    <section className="py-16 sm:py-24">
      <div className="container-site">
        <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="pill-label mb-5">Actualidad fiscal</p>
            <h2 className={`${serif} text-[2.1rem] leading-[1.1] text-ink sm:text-5xl`}>
              Alertas y <Highlight text="*análisis*" />
            </h2>
          </div>
          <Link href={href(site.locale, 'blog')} className="inline-flex items-center gap-2 text-sm font-semibold text-accent">
            Ver todas las publicaciones <Icon name="arrow" className="size-4" />
          </Link>
        </div>
        {posts.length ? (
          <div className="grid gap-5 md:grid-cols-3">
            {posts.map((p) => (
              <PostCard key={p.id} post={p} locale={site.locale} dict={site.dict} />
            ))}
          </div>
        ) : (
          <div className="grid gap-px overflow-hidden rounded-card border border-line bg-line md:grid-cols-3">
            {insightExamples.map((e) => (
              <Link key={e.title} href={href(site.locale, 'blog')} className="group flex min-h-[220px] flex-col bg-white p-7">
                <span className="text-xs font-semibold tracking-[0.14em] text-accent uppercase">{e.tag}</span>
                <h3 className={`${serif} mt-4 text-xl leading-snug text-ink group-hover:text-accent`}>{e.title}</h3>
                <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-ink">
                  Leer <Icon name="arrow" className="size-4 transition group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

export function ConfianzaCta({ block, site }: OverrideProps<'cta'>) {
  const primary = resolveLink(block.primary, ctx(site))
  const secondary = resolveLink(block.secondary, ctx(site))
  return (
    <section className="on-dark grid-lines relative overflow-hidden bg-ink text-white">
      <div className="container-site grid gap-10 py-20 sm:py-24 lg:grid-cols-[1.4fr_1fr] lg:items-end">
        <div>
          <h2 className={`${serif} text-4xl leading-tight sm:text-[3.4rem]`}>
            <Highlight text={block.title} dark />
          </h2>
          {block.text && <p className="mt-6 max-w-2xl text-lg text-white/70">{block.text}</p>}
        </div>
        <div className="flex flex-wrap gap-3 lg:justify-end">
          {primary && <ButtonLink link={primary} label={primary.label || site.dict.nav.book} arrow={false} />}
          {secondary && <ButtonLink link={secondary} label={secondary.label || 'WhatsApp'} variant="glass" arrow={false} />}
        </div>
      </div>
    </section>
  )
}
