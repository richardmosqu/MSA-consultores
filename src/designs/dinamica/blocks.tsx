// Propuesta D · Dinámica — inspirada en las referencias theClose, MoneyHub y Malloy Banks:
// portada con degradado azul noche → azul, titulares condensados en mayúsculas, acento azul hielo,
// herramienta de necesidades en panel azul hielo, retícula "bento" con cifras y gráficos, servicios como
// filas, equipo en círculos alrededor de una estrella y cierre en banda azul hielo con flecha grande.
import Link from 'next/link'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { ButtonLink } from '@/components/ButtonLink'
import { Highlight } from '@/components/Highlight'
import { Icon } from '@/components/Icon'
import { MediaImage, hasMedia } from '@/components/Media'
import { href } from '@/i18n/config'
import { bookingLink, resolveLink } from '@/lib/links'
import { getServices, getTeam, getTestimonials } from '@/lib/payload'
import { DinamicaTestimonialsCarousel } from './DinamicaTestimonials'
import { NeedsExplorer } from '../NeedsExplorer'
import { needs } from '../needs'
import { findBlock, needsData, type OverrideProps } from '../shared'

const ctx = (site: OverrideProps<'hero'>['site']) => ({
  settings: site.settings,
  locale: site.locale,
  whatsappMessage: site.whatsappMessage,
})

const heading = 'font-display font-bold uppercase leading-[0.92] tracking-[-0.005em]'

export function DinamicaHero({ block, site, blocks, breadcrumbs }: OverrideProps<'hero'>) {
  const primary = resolveLink(block.primary, ctx(site))
  const secondary = resolveLink(block.secondary, ctx(site))
  const large = block.size !== 'compact'
  const stats = large ? findBlock(blocks, 'stats') : undefined
  const { services, booking } = needsData(site)

  return (
    <section className="relative">
      <div className="on-dark bg-gradient-to-b from-[#060d2e] via-[#0c1f66] to-[#24439f] text-white">
        <div className={`container-site ${large ? 'pt-32 pb-36 sm:pt-40' : 'pt-32 pb-16 sm:pt-40 sm:pb-20'}`}>
          <div className={`grid gap-10 ${large ? 'lg:grid-cols-[1.5fr_1fr] lg:items-end' : ''}`}>
            <div className="animate-rise">
              {breadcrumbs && <Breadcrumbs items={breadcrumbs} />}
              <h1 className={`${heading} ${large ? 'text-[3.2rem] sm:text-7xl lg:text-[5.6rem]' : 'text-5xl sm:text-6xl'}`}>
                <Highlight text={block.title} dark />
              </h1>
              {block.subtitle && <p className="mt-6 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">{block.subtitle}</p>}
              {(primary || secondary) && (
                <div className="mt-8 flex flex-wrap gap-3">
                  {primary && <ButtonLink link={primary} label={primary.label || site.dict.nav.book} />}
                  {secondary && <ButtonLink link={secondary} label={secondary.label || 'WhatsApp'} variant="glass" arrow={false} />}
                </div>
              )}
            </div>
            {large && (
              <ul className="space-y-1 text-sm">
                {site.dict.brand.pillars.map((p, i) => (
                  <li
                    key={p}
                    className={`flex items-center gap-3 rounded-lg px-3 py-2 ${i === 1 ? 'bg-pop font-semibold text-ink' : 'text-white/75'}`}
                  >
                    <Icon name="arrow" className="size-4" />
                    {p}
                  </li>
                ))}
              </ul>
            )}
          </div>

          {stats?.items && stats.items.length > 0 && (
            <dl className="mt-14 grid grid-cols-2 gap-6 border-t border-white/15 pt-8 sm:grid-cols-4">
              {stats.items.slice(0, 4).map((s, i) => (
                <div key={s.id ?? i}>
                  <dt className="order-2 text-sm text-white/60">{s.label}</dt>
                  <dd className="font-display text-4xl font-bold sm:text-5xl">{s.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </div>

      {large && (
        <div className="relative -mt-24 bg-[linear-gradient(to_bottom,transparent_0,transparent_6rem,#fff_6rem)] pb-6">
          <div className="container-site">
            <div className="rounded-[28px] bg-pop p-5 sm:p-10">
              <h2 className={`${heading} mb-6 text-center text-4xl text-ink sm:text-5xl`}>¿Qué necesita tu empresa?</h2>
              <NeedsExplorer needs={needs} services={services} booking={booking} variant="dinamica" />
            </div>
          </div>
        </div>
      )}
      {hasMedia(block.image) && !large && (
        <div className="container-site -mt-10">
          <div className="relative aspect-[21/9] overflow-hidden rounded-[28px]">
            <MediaImage media={block.image} size="wide" />
          </div>
        </div>
      )}
    </section>
  )
}

/** Barras decorativas que crecen (cifra de años). */
function Bars() {
  const h = [32, 48, 40, 64, 56, 82, 100]
  return (
    <div className="flex h-32 items-end gap-2" aria-hidden>
      {h.map((v, i) => (
        <span key={i} className="flex-1 rounded-t-md bg-gradient-to-t from-pop/60 to-pop" style={{ height: `${v}%` }} />
      ))}
    </div>
  )
}

/** Anillo de 7 segmentos (7 áreas). */
function Ring() {
  const r = 52
  const c = 2 * Math.PI * r
  const seg = c / 7
  return (
    <svg viewBox="0 0 140 140" className="size-36" aria-hidden>
      {Array.from({ length: 7 }).map((_, i) => (
        <circle
          key={i}
          cx="70"
          cy="70"
          r={r}
          fill="none"
          stroke={i % 2 ? '#0a0f2c' : '#2c4fbf'}
          strokeWidth="14"
          strokeDasharray={`${seg - 6} ${c - seg + 6}`}
          strokeDashoffset={-i * seg}
          transform="rotate(-90 70 70)"
        />
      ))}
      <text x="70" y="78" textAnchor="middle" className="fill-ink font-display text-[34px] font-bold">
        7
      </text>
    </svg>
  )
}

/** Retícula "bento": cifras, gráficos y accesos. */
export function DinamicaHighlights({ block, site, blocks }: OverrideProps<'highlights'>) {
  const stats = findBlock(blocks, 'stats')?.items ?? []
  const years = stats[0]
  const [about, book, cases] = block.items ?? []
  const ctxL = ctx(site)
  const aboutLink = about && resolveLink(about.link, ctxL)
  const bookLink = book && resolveLink(book.link, ctxL)
  const casesLink = cases && resolveLink(cases.link, ctxL)

  return (
    <section className="py-16 sm:py-24">
      <div className="container-site">
        <div className="mb-10 grid gap-6 lg:grid-cols-2 lg:items-end">
          <h2 className={`${heading} text-5xl text-ink sm:text-6xl`}>
            Todo lo que tu empresa necesita, <Highlight text="*en un solo lugar*" />
          </h2>
          <p className="text-lg leading-relaxed text-muted lg:pl-10">{site.dict.meta.defaultDescription}</p>
        </div>

        <div className="grid auto-rows-[minmax(220px,auto)] gap-4 md:grid-cols-3">
          {/* Años */}
          <div className="flex flex-col justify-between rounded-[24px] bg-ink p-7 text-white md:row-span-2">
            <p className="text-lg text-pop">Acompañando empresas desde hace</p>
            <Bars />
            <p className="font-display text-7xl leading-none font-bold text-pop">
              {years?.value ?? '18+'} <span className="text-2xl font-semibold text-white/80">años</span>
            </p>
          </div>

          {/* Áreas */}
          <div className="flex items-center justify-between gap-4 rounded-[24px] bg-surface p-7">
            <div>
              <p className="text-xl font-semibold text-ink">Áreas especializadas</p>
              <p className="mt-2 text-sm text-muted">Fiscal, auditoría, RRHH, legal, compliance, activos y finanzas.</p>
            </div>
            <Ring />
          </div>

          {/* Tarjeta de estado (mockup) */}
          <div className="relative overflow-hidden rounded-[24px] bg-surface p-7">
            <p className="text-xl font-semibold text-ink">Tu empresa, al día</p>
            <div className="absolute right-6 bottom-6 left-10 space-y-2 rounded-2xl bg-white p-4 shadow-[0_20px_40px_-25px_rgba(10,15,44,0.5)]">
              {['Declaración de renta', 'ITBMS mensual', 'Planilla SIPE'].map((r) => (
                <p key={r} className="flex items-center justify-between text-sm text-ink">
                  {r}
                  <span className="rounded-full bg-pop px-2 py-0.5 text-[0.68rem] font-bold">Al día</span>
                </p>
              ))}
            </div>
          </div>

          {/* Quiénes somos */}
          {about && (
            <Link
              href={aboutLink?.href ?? href(site.locale, 'nosotros')}
              className="group flex flex-col justify-between rounded-[24px] bg-accent p-7 text-white"
            >
              <p className="text-xs font-semibold tracking-[0.14em] text-white/70 uppercase">{about.label}</p>
              <p className="mt-6 text-2xl leading-snug font-semibold">{about.title}</p>
              <span className="mt-6 grid size-11 place-items-center self-end rounded-full bg-white text-ink transition group-hover:rotate-45">
                <Icon name="arrowUpRight" className="size-4" />
              </span>
            </Link>
          )}

          {/* Agenda */}
          {book && bookLink && (
            <a
              href={bookLink.href}
              {...(bookLink.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="group flex flex-col justify-between rounded-[24px] bg-pop p-7 text-ink"
            >
              <p className={`${heading} text-4xl`}>{book.title}</p>
              <span className="mt-6 grid size-14 place-items-center self-end rounded-2xl border-2 border-ink transition group-hover:bg-ink group-hover:text-pop">
                <Icon name="arrowUpRight" className="size-6" />
              </span>
            </a>
          )}

          {/* Casos */}
          {cases && (
            <Link
              href={casesLink?.href ?? href(site.locale, 'casos-de-exito')}
              className="flex flex-col justify-between rounded-[24px] bg-surface p-7 md:col-span-2"
            >
              <p className="text-xs font-semibold tracking-[0.14em] text-muted uppercase">{cases.label}</p>
              <p className="mt-4 text-2xl leading-snug font-semibold text-ink sm:text-3xl">{cases.title}</p>
              {cases.text && <p className="mt-4 text-sm text-muted">{cases.text}</p>}
            </Link>
          )}

          {/* Presencia regional */}
          <Link
            href={href(site.locale, 'contacto')}
            className="relative flex flex-col justify-between overflow-hidden rounded-[24px] bg-[#0b1d7a] p-7 text-white"
          >
            <div
              aria-hidden
              className="absolute inset-0 text-white/15"
              style={{ backgroundImage: 'radial-gradient(currentColor 1.3px, transparent 1.5px)', backgroundSize: '12px 12px' }}
            />
            <p className="relative text-xs font-semibold tracking-[0.14em] text-white/60 uppercase">Presencia regional</p>
            <ul className="relative mt-6 space-y-1.5 font-display text-3xl font-bold uppercase">
              {['Panamá', 'Azuero', 'Brasil', 'Europa'].map((c, i) => (
                <li key={c} className="flex items-center gap-3">
                  <span className={`size-2.5 rounded-full ${i < 2 ? 'bg-pop' : 'bg-white/50'}`} />
                  {c}
                </li>
              ))}
            </ul>
          </Link>
        </div>
      </div>
    </section>
  )
}

export function DinamicaStats() {
  // Las cifras ya van en la portada.
  return null
}

export async function DinamicaServices({ block, site }: OverrideProps<'servicesGrid'>) {
  const services = await getServices(site.locale, { onlyFeatured: !!block.onlyFeatured })
  return (
    <section className="py-16 sm:py-24">
      <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.6fr]">
        <div>
          {block.eyebrow && <p className="mb-4 text-sm font-semibold text-accent">{block.eyebrow}</p>}
          <h2 className={`${heading} text-5xl text-ink sm:text-6xl`}>
            <Highlight text={block.title} />
          </h2>
          {block.intro && <p className="mt-6 text-lg leading-relaxed text-muted">{block.intro}</p>}
          <Link
            href={href(site.locale, 'servicios')}
            className="group mt-10 flex items-end justify-between rounded-[24px] bg-ink p-7 text-white"
          >
            <span className="text-2xl leading-tight font-semibold">
              Ver todos
              <br />
              los servicios
            </span>
            <span className="grid size-14 place-items-center rounded-2xl border-2 border-pop text-pop transition group-hover:bg-pop group-hover:text-ink">
              <Icon name="arrowUpRight" className="size-6" />
            </span>
          </Link>
        </div>
        <ul className="grid gap-x-8 gap-y-2 sm:grid-cols-2">
          {services.map((s) => (
            <li key={s.id}>
              <Link
                href={href(site.locale, 'servicios', s.slug ?? '')}
                className="group flex gap-4 rounded-2xl p-4 transition hover:bg-surface"
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-surface text-accent group-hover:bg-pop group-hover:text-ink">
                  <Icon name={s.icon ?? 'shield'} className="size-5" />
                </span>
                <span>
                  <span className="block text-lg font-semibold text-ink">{s.title}</span>
                  {s.summary && <span className="mt-1 block text-sm leading-relaxed text-muted">{s.summary}</span>}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function DinamicaDepartments({ block, site }: OverrideProps<'departments'>) {
  const departments = site.settings.departments ?? []
  if (!departments.length) return null
  return (
    <section id="agendar" className="py-16 sm:py-20">
      <div className="container-site grid items-center gap-12 lg:grid-cols-2">
        <div>
          <h2 className={`${heading} text-5xl text-ink sm:text-6xl`}>
            <Highlight text={block.title} />
          </h2>
          {block.intro && <p className="mt-5 text-lg text-muted">{block.intro}</p>}
          <div className="mt-8 flex flex-wrap gap-2">
            {departments.map((d, i) => {
              const l = bookingLink(site.settings, site.locale, d.bookingUrl)
              return (
                <a
                  key={d.id ?? i}
                  href={l.href}
                  {...(l.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="rounded-xl border-2 border-ink px-4 py-2.5 text-sm font-semibold text-ink transition hover:bg-ink hover:text-pop"
                >
                  {d.name}
                </a>
              )
            })}
          </div>
        </div>
        <div className="relative mx-auto aspect-square w-full max-w-sm">
          <div className="absolute inset-0 rounded-full border-[10px] border-pop" />
          <div className="absolute inset-6 grid place-items-center rounded-full bg-gradient-to-br from-[#0b1d7a] to-[#2c4fbf] text-white">
            <Icon name="calendar" className="size-24" strokeWidth={1.2} />
          </div>
          <div className="absolute right-[-6%] bottom-[8%] w-52 overflow-hidden rounded-2xl bg-white shadow-[0_20px_40px_-20px_rgba(10,15,44,0.6)]">
            <p className="bg-ink px-4 py-2 text-center text-xs font-bold tracking-[0.25em] text-white uppercase">Agenda en línea</p>
            <div className="space-y-1.5 p-4 text-sm text-ink">
              <p className="flex justify-between">
                Elige el área <span className="h-2 w-12 self-center rounded-full bg-pop" />
              </p>
              <p className="flex justify-between">
                Día y hora <span className="h-2 w-16 self-center rounded-full bg-ink" />
              </p>
              <p className="flex justify-between">
                Confirmación <span className="h-2 w-10 self-center rounded-full bg-pop" />
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export async function DinamicaTeam({ block, site }: OverrideProps<'teamGrid'>) {
  const team = (await getTeam(site.locale, 4)).slice(0, 4)
  const initials = (n: string) =>
    n
      .split(' ')
      .map((p) => p[0])
      .slice(0, 2)
      .join('')
  return (
    <section className="bg-surface py-16 sm:py-24">
      <div className="container-site grid items-center gap-12 lg:grid-cols-2">
        <div className="relative mx-auto grid w-full max-w-md grid-cols-2 gap-5">
          <svg viewBox="0 0 100 100" className="absolute top-1/2 left-1/2 z-0 size-44 -translate-x-1/2 -translate-y-1/2 text-pop" aria-hidden>
            <path d="M50 0C54 38 62 46 100 50 62 54 54 62 50 100 46 62 38 54 0 50 38 46 46 38 50 0Z" fill="currentColor" />
          </svg>
          {team.map((p) => (
            <div key={p.id} className="relative z-10 aspect-square overflow-hidden rounded-full bg-white ring-8 ring-surface">
              {hasMedia(p.photo) ? (
                <MediaImage media={p.photo} size="thumb" sizes="200px" className="grayscale" />
              ) : (
                <span className="grid size-full place-items-center font-display text-5xl font-bold text-ink">{initials(p.name)}</span>
              )}
            </div>
          ))}
        </div>
        <div>
          <h2 className={`${heading} text-5xl text-ink sm:text-6xl`}>
            <Highlight text={block.title} />
          </h2>
          <p className="mt-6 flex items-center gap-3 text-lg font-semibold text-ink">
            <span className="rounded-lg bg-pop px-3 py-1 font-display text-2xl">18+</span> años acompañando empresas
          </p>
          <p className="mt-5 text-lg leading-relaxed text-muted">{block.intro || site.dict.team.intro}</p>
          <Link
            href={href(site.locale, 'equipo')}
            className="mt-8 inline-flex items-center gap-6 rounded-xl border-2 border-ink px-5 py-3 font-semibold text-ink transition hover:bg-ink hover:text-white"
          >
            Conoce al equipo <Icon name="arrowUpRight" className="size-5" />
          </Link>
        </div>
      </div>
    </section>
  )
}

export async function DinamicaTestimonials({ block, site }: OverrideProps<'testimonials'>) {
  const chosen = (block.items ?? []).filter((t) => typeof t === 'object')
  const items = (chosen.length ? chosen : await getTestimonials(site.locale)).filter((t) => typeof t === 'object')
  if (!items.length) return null
  return (
    <section className="py-16 sm:py-24">
      <div className="container-site">
        <h2 className={`${heading} mx-auto mb-12 max-w-3xl text-center text-5xl text-ink sm:text-6xl`}>
          <Highlight text={block.title} />
        </h2>
        <DinamicaTestimonialsCarousel
          items={items.map((t) => ({ id: t.id, quote: t.quote, author: t.author, company: t.company }))}
        />
      </div>
    </section>
  )
}

export function DinamicaCta({ block, site }: OverrideProps<'cta'>) {
  const primary = resolveLink(block.primary, ctx(site)) ?? bookingLink(site.settings, site.locale)
  const external = 'external' in primary && primary.external
  return (
    <section className="py-10 sm:py-16">
      <div className="container-site">
        <a
          href={primary.href}
          {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          className="group grid items-center gap-8 rounded-[28px] bg-pop p-8 text-ink sm:p-12 lg:grid-cols-[1.4fr_1fr_auto]"
        >
          <h2 className={`${heading} text-5xl sm:text-6xl`}>{block.title.replace(/\*/g, '')}</h2>
          {block.text && <p className="text-sm leading-relaxed">{block.text}</p>}
          <span className="grid size-24 place-items-center rounded-3xl border-2 border-ink transition group-hover:bg-ink group-hover:text-pop">
            <Icon name="arrowUpRight" className="size-10" strokeWidth={1.6} />
          </span>
        </a>
      </div>
    </section>
  )
}
