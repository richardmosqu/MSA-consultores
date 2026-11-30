// Propuesta C · Confianza — inspirada en la referencia de Bankrate: portada azul noche con titular
// en serifa y trazo a mano, formas azules con tarjetas de información flotantes, banda crema con
// cifras, panel celeste con pestañas según la etapa de la empresa y destellos como acento.
import Link from 'next/link'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { ButtonLink } from '@/components/ButtonLink'
import { Highlight } from '@/components/Highlight'
import { Icon } from '@/components/Icon'
import { MediaImage, hasMedia } from '@/components/Media'
import { href } from '@/i18n/config'
import { bookingLink, resolveLink } from '@/lib/links'
import { getServices, getTestimonials } from '@/lib/payload'
import { NeedsExplorer, Sparkle } from './NeedsExplorer'
import { needs } from './needs'
import { findBlock, needsData, type OverrideProps } from './shared'

const ctx = (site: OverrideProps<'hero'>['site']) => ({
  settings: site.settings,
  locale: site.locale,
  whatsappMessage: site.whatsappMessage,
})

/** Formas azules con tarjetas flotantes (o la foto del hero dentro del arco, si la hay). */
function HeroVisual({ block }: { block: OverrideProps<'hero'>['block'] }) {
  return (
    <div className="relative mx-auto aspect-[1/1] w-full max-w-[540px]">
      {/* Arcos azules */}
      <div className="absolute top-[6%] right-[4%] h-[78%] w-[52%] rounded-t-full rounded-b-[28px] bg-accent" />
      <div className="absolute bottom-0 left-[8%] h-[48%] w-[44%] rounded-tl-[220px] rounded-tr-[24px] rounded-b-[24px] bg-accent" />
      <div className="absolute top-[14%] left-[22%] h-[64%] w-[46%] overflow-hidden rounded-t-full rounded-b-[24px] bg-[#16284d] ring-1 ring-white/10">
        {hasMedia(block.image) ? (
          <MediaImage media={block.image} size="portrait" priority sizes="(min-width: 1024px) 25vw, 60vw" />
        ) : (
          <div className="absolute inset-0 grid place-items-center">
            <span className="font-serif text-5xl tracking-wide text-white/90 sm:text-7xl">MSA</span>
            <span className="absolute bottom-6 text-[0.62rem] font-semibold tracking-[0.25em] text-white/40 uppercase">
              Foto del equipo
            </span>
          </div>
        )}
      </div>
      <Sparkle className="absolute top-[4%] right-[-2%] size-16 text-white" />

      {/* Tarjetas flotantes */}
      <div className="absolute top-[8%] left-[-4%] w-44 rounded-2xl bg-white p-4 text-ink shadow-[0_20px_40px_-18px_rgba(0,0,0,0.6)] sm:left-[-8%]">
        <p className="text-xs font-semibold">Declaración de renta</p>
        <p className="mt-1 flex items-center gap-1 text-[0.7rem] text-emerald-600">
          <Icon name="finance" className="size-3.5" /> presentada a tiempo
        </p>
        <p className="mt-3 font-display text-3xl leading-none">Al día</p>
      </div>
      <div className="absolute right-[-2%] bottom-[22%] w-60 rounded-2xl bg-white p-4 text-ink shadow-[0_20px_40px_-18px_rgba(0,0,0,0.6)] sm:right-[-6%]">
        <div className="flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-xl bg-accent-soft text-accent">
            <Icon name="calendar" className="size-5" />
          </span>
          <div>
            <p className="text-xs text-muted">Próxima reunión</p>
            <p className="text-sm font-semibold">Fiscal y Tributario</p>
          </div>
        </div>
      </div>
      <div className="absolute bottom-[4%] left-[38%] rounded-full bg-white px-4 py-2 text-xs font-semibold text-ink shadow-lg">
        <span className="text-accent">●</span> Planilla SIPE · al día
      </div>
    </div>
  )
}

export function ConfianzaHero({ block, site, blocks, breadcrumbs }: OverrideProps<'hero'>) {
  const primary = resolveLink(block.primary, ctx(site))
  const secondary = resolveLink(block.secondary, ctx(site))
  const large = block.size !== 'compact'
  const stats = large ? findBlock(blocks, 'stats') : undefined

  return (
    <>
      <section className="on-dark relative overflow-hidden bg-ink text-white">
        <div
          className={`container-site grid items-center gap-12 ${large ? 'pt-32 pb-16 lg:grid-cols-[1.05fr_1fr] lg:pt-36 lg:pb-20' : 'pt-32 pb-14 sm:pt-40'}`}
        >
          <div className="animate-rise">
            {breadcrumbs && <Breadcrumbs items={breadcrumbs} />}
            {block.eyebrow && <p className="mb-5 text-sm font-semibold text-[#8fb0ff]">{block.eyebrow}</p>}
            <h1 className={`font-display font-semibold tracking-[-0.02em] ${large ? 'text-[2.7rem] leading-[1.05] sm:text-6xl lg:text-[4.1rem]' : 'text-4xl leading-tight sm:text-5xl'}`}>
              <Highlight text={block.title} dark />
            </h1>
            {block.subtitle && <p className="mt-6 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">{block.subtitle}</p>}
            {(primary || secondary) && (
              <div className="mt-9 flex flex-wrap gap-3">
                {primary && <ButtonLink link={primary} label={primary.label || site.dict.nav.book} arrow={false} />}
                {secondary && (
                  <ButtonLink link={secondary} label={secondary.label || site.dict.common.learnMore} variant="glass" arrow={false} />
                )}
              </div>
            )}
          </div>
          {large && <HeroVisual block={block} />}
        </div>
      </section>

      {stats?.items && stats.items.length > 0 && (
        <section className="bg-surface">
          <div className="container-site grid items-center gap-8 py-14 lg:grid-cols-[1fr_2fr]">
            <p className="font-display text-3xl leading-tight font-semibold tracking-[-0.02em] text-ink sm:text-[2.1rem]">
              La prueba está en <Highlight text="*cada empresa*" /> que acompañamos.
            </p>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {stats.items.slice(0, 3).map((s, i) => (
                <div key={s.id ?? i} className="flex items-center gap-4 rounded-2xl bg-white p-3 pr-5 shadow-[0_10px_30px_-22px_rgba(13,27,51,0.5)]">
                  <span className="grid h-16 min-w-20 place-items-center rounded-xl bg-accent-soft px-3 font-display text-3xl font-semibold text-accent">
                    {s.value}
                  </span>
                  <span className="text-sm leading-snug font-semibold text-ink">{s.label}</span>
                </div>
              ))}
            </div>
            <Link
              href={href(site.locale, 'nosotros')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-ink underline underline-offset-4 lg:col-start-2"
            >
              Conoce nuestra historia <Icon name="arrow" className="size-4 text-accent" />
            </Link>
          </div>
        </section>
      )}
    </>
  )
}

/** "Construye tu empresa sobre una base más sólida" + panel con pestañas por etapa. */
export function ConfianzaHighlights({ site }: OverrideProps<'highlights'>) {
  const { services, booking } = needsData(site)
  return (
    <section className="bg-surface pt-6 pb-16 sm:pb-24">
      <div className="container-site">
        <div className="section-heading is-center mx-auto mb-10 max-w-3xl text-center">
          <h2 className="font-display text-[2.2rem] leading-[1.1] font-semibold tracking-[-0.02em] text-ink sm:text-5xl">
            <Highlight text="Construye tu empresa sobre una base *más sólida*." />
          </h2>
        </div>
        <div className="rounded-[32px] bg-[#dfe8ff] px-5 py-10 sm:px-12 sm:py-14">
          <NeedsExplorer needs={needs} services={services} booking={booking} variant="confianza" />
        </div>
      </div>
    </section>
  )
}

export function ConfianzaStats() {
  // Las cifras ya aparecen en la banda bajo la portada.
  return null
}

export async function ConfianzaServices({ block, site }: OverrideProps<'servicesGrid'>) {
  const services = await getServices(site.locale, { onlyFeatured: !!block.onlyFeatured })
  return (
    <section className="py-16 sm:py-24">
      <div className="container-site">
        <div className="mb-12 grid gap-6 lg:grid-cols-2 lg:items-end">
          <div className="section-heading">
            {block.eyebrow && <p className="mb-4 text-sm font-semibold text-accent">{block.eyebrow}</p>}
            <h2 className="font-display text-[2.1rem] leading-[1.1] font-semibold tracking-[-0.02em] text-ink sm:text-5xl">
              <Highlight text={block.title} />
            </h2>
          </div>
          {block.intro && <p className="text-lg leading-relaxed text-muted">{block.intro}</p>}
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <Link
              key={s.id}
              href={href(site.locale, 'servicios', s.slug ?? '')}
              className="group flex flex-col rounded-[20px] border border-line bg-white p-7 transition hover:border-accent hover:shadow-[0_24px_50px_-30px_rgba(31,91,255,0.5)]"
            >
              <span className="grid size-12 place-items-center rounded-xl bg-accent text-white">
                <Icon name={s.icon ?? 'shield'} className="size-6" />
              </span>
              <h3 className="mt-6 font-display text-2xl font-semibold tracking-[-0.01em] text-ink">{s.title}</h3>
              {s.summary && <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{s.summary}</p>}
              <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-accent">
                Ver servicio <Icon name="arrow" className="size-4 transition group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

export function ConfianzaDepartments({ block, site }: OverrideProps<'departments'>) {
  const departments = site.settings.departments ?? []
  if (!departments.length) return null
  return (
    <section id="agendar" className="py-4">
      <div className="container-site">
        <div className="on-dark relative overflow-hidden rounded-[32px] bg-ink px-6 py-12 text-white sm:px-12 sm:py-16">
          <Sparkle className="absolute top-8 right-8 size-14 text-accent" />
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl leading-tight font-semibold tracking-[-0.02em] sm:text-[2.6rem]">
              <Highlight text={block.title} dark />
            </h2>
            {block.intro && <p className="mt-4 text-lg text-white/70">{block.intro}</p>}
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            {departments.map((d, i) => {
              const l = bookingLink(site.settings, site.locale, d.bookingUrl)
              return (
                <a
                  key={d.id ?? i}
                  href={l.href}
                  {...(l.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="group inline-flex items-center gap-3 rounded-full bg-white py-2 pr-5 pl-2 text-sm font-semibold text-ink transition hover:bg-accent hover:text-white"
                >
                  <span className="grid size-8 place-items-center rounded-full bg-accent-soft text-accent">
                    <Icon name={d.icon ?? 'shield'} className="size-4" />
                  </span>
                  {d.name}
                </a>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export async function ConfianzaTestimonials({ block, site }: OverrideProps<'testimonials'>) {
  const chosen = (block.items ?? []).filter((t) => typeof t === 'object')
  const items = chosen.length ? chosen : await getTestimonials(site.locale)
  if (!items.length) return null
  return (
    <section className="py-16 sm:py-24">
      <div className="container-site">
        <div className="section-heading mx-auto mb-12 max-w-3xl text-center">
          <h2 className="font-display text-[2.1rem] leading-[1.1] font-semibold tracking-[-0.02em] text-ink sm:text-5xl">
            <Highlight text={block.title} />
          </h2>
        </div>
        <div className="grid gap-5 lg:grid-cols-2">
          {items.map((t) =>
            typeof t === 'object' ? (
              <figure key={t.id} className="relative flex flex-col rounded-[24px] bg-[#dfe8ff] p-8 sm:p-10">
                <Sparkle className="absolute -top-4 right-8 size-10 text-accent" />
                <blockquote className="font-display text-xl leading-relaxed text-ink sm:text-[1.4rem]">“{t.quote}”</blockquote>
                <figcaption className="mt-auto flex items-center gap-3 pt-8">
                  <span className="grid size-11 place-items-center rounded-full bg-accent font-semibold text-white">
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

export function ConfianzaCta({ block, site }: OverrideProps<'cta'>) {
  const primary = resolveLink(block.primary, ctx(site))
  const secondary = resolveLink(block.secondary, ctx(site))
  return (
    <section className="on-dark relative overflow-hidden bg-ink text-white">
      <Sparkle className="absolute top-10 right-[12%] size-20 text-accent" />
      <div className="container-site py-20 text-center sm:py-28">
        <h2 className="mx-auto max-w-3xl font-display text-4xl leading-tight font-semibold tracking-[-0.02em] sm:text-6xl">
          <Highlight text={block.title} dark />
        </h2>
        {block.text && <p className="mx-auto mt-6 max-w-2xl text-lg text-white/70">{block.text}</p>}
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {primary && <ButtonLink link={primary} label={primary.label || site.dict.nav.book} arrow={false} />}
          {secondary && <ButtonLink link={secondary} label={secondary.label || 'WhatsApp'} variant="glass" arrow={false} />}
        </div>
      </div>
    </section>
  )
}
