// Portadas de B · Cercana.
// - Grande (inicio): foto del equipo a sangre en un marco redondeado, con zoom lento, titular de peso
//   regular y tarjetas de vidrio flotando sobre la foto (próximo vencimiento, estado de la oficina,
//   voz de cliente con iniciales). Abajo, accesos a las áreas de servicio.
// - Compacta (internas y páginas fijas): panel azul noche con el texto a la izquierda y un panel de
//   foto redondeado a la derecha.
import Link from 'next/link'
import type { ReactNode } from 'react'
import { Breadcrumbs, type Crumb } from '@/components/Breadcrumbs'
import { ButtonLink } from '@/components/ButtonLink'
import { Highlight } from '@/components/Highlight'
import { Icon } from '@/components/Icon'
import { Photo } from '@/components/Photo'
import { OfficeStatus } from '@/components/live/OfficeStatus'
import { deadlineItems } from '@/components/live/deadlines'
import { href } from '@/i18n/config'
import { resolveLink } from '@/lib/links'
import { getTestimonials } from '@/lib/payload'
import { pagePhoto, type DemoPhotoKey } from '@/lib/demo-photos'
import type { Media } from '@/payload-types'
import type { OverrideProps } from '../types'
import { findBlock } from '../shared'
import { copyFor } from './copy'
import { Eyebrow, InitialsAvatar, linkCtx, shortQuote } from './ui'

export async function CercanaHero(props: OverrideProps<'hero'>) {
  const { block, site, page, breadcrumbs, first, blocks } = props
  const ctx = linkCtx(site)
  const primary = resolveLink(block.primary, ctx)
  const secondary = resolveLink(block.secondary, ctx)
  const buttons =
    primary || secondary ? (
      <div className="flex flex-wrap items-center gap-3">
        {primary && <ButtonLink link={primary} label={primary.label || site.dict.nav.book} />}
        {secondary && (
          <ButtonLink link={secondary} label={secondary.label || site.dict.common.learnMore} variant="glass" arrow={false} />
        )}
      </div>
    ) : null

  if (block.size === 'compact') {
    // Una cifra de la propia página (si la tiene) acompaña la foto.
    const stat = findBlock(blocks, 'stats')?.items?.[0]
    return (
      <PageHero
        crumbs={breadcrumbs}
        eyebrow={block.eyebrow}
        title={block.title}
        intro={block.subtitle}
        media={block.image}
        photo={pagePhoto[page] ?? 'office-open'}
        priority={first}
        aside={
          stat ? (
            <div className="rounded-ui bg-white/90 px-5 py-4 text-ink shadow-[0_20px_40px_-24px_rgba(3,8,35,0.6)] backdrop-blur">
              <p className="font-display text-3xl leading-none">{stat.value}</p>
              <p className="mt-1.5 text-xs font-medium text-muted">{stat.label}</p>
            </div>
          ) : undefined
        }
      >
        {buttons}
      </PageHero>
    )
  }

  const c = copyFor(site.locale)
  const next = deadlineItems(site, 1)[0]
  // Voz de cliente: de preferencia una que no aparezca ya en las tarjetas destacadas.
  const quoted = JSON.stringify(findBlock(blocks, 'highlights')?.items ?? [])
  const testimonials = await getTestimonials(site.locale)
  const fresh = testimonials.filter((t) => !quoted.includes(t.author))
  const voice = shortQuote(fresh.length ? fresh : testimonials, 100)
  const shortcuts = site.serviceLinks.slice(0, 3)

  return (
    <section className="pt-2 sm:pt-3">
      <div className="c-hero frame on-dark relative isolate flex min-h-[660px] flex-col overflow-hidden bg-ink text-white lg:min-h-[max(680px,calc(100svh-1.5rem))]">
        <div className="absolute inset-0 -z-10" aria-hidden={!block.image}>
          <Photo media={block.image} demo={pagePhoto[page] ?? 'hero-team'} size="wide" priority={first} sizes="100vw" className="ken-burns" />
          <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/55 to-ink/10" />
          <div className="absolute inset-x-0 bottom-0 h-3/4 bg-gradient-to-t from-ink/85 via-ink/35 to-transparent" />
          <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-ink/60 to-transparent" />
        </div>

        <div className="container-site relative grid flex-1 items-center gap-10 pt-32 pb-8 sm:pt-40 lg:grid-cols-12 lg:pb-10">
          <div className="stagger-in lg:col-span-7">
            {block.eyebrow && <Eyebrow dark>{block.eyebrow}</Eyebrow>}
            <h1 className="display-xl mt-6 max-w-[15ch] text-white">
              <Highlight text={block.title} dark />
            </h1>
            {block.subtitle && (
              <p className="mt-6 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">{block.subtitle}</p>
            )}
            {buttons && <div className="mt-9">{buttons}</div>}
            <OfficeStatus
              t={site.dict.tools}
              locale={site.locale}
              className="mt-8 rounded-dot bg-white/10 px-3.5 py-2 text-xs font-medium text-white/85 ring-1 ring-white/15 backdrop-blur"
            />
          </div>

          {/* Tarjetas de vidrio sobre la foto (escritorio) */}
          <div className="relative hidden h-[520px] self-center lg:col-span-5 lg:block">
            {next && (
              <div className="c-float-in absolute top-[250px] right-0 w-[262px] xl:w-[270px]" style={{ animationDelay: '0.6s' }}>
                <div className="float-y-slow rounded-card bg-white/95 p-5 text-ink shadow-[0_30px_60px_-30px_rgba(3,8,35,0.7)] backdrop-blur">
                  <div className="flex items-center justify-between">
                    <p className="text-[0.65rem] font-semibold tracking-[0.12em] text-muted uppercase">{c.nextDeadline}</p>
                    <Icon name="calendar" className="size-4 text-accent" />
                  </div>
                  <div className="mt-4 flex items-center gap-4">
                    <time
                      dateTime={next.date}
                      className="grid size-14 shrink-0 place-items-center rounded-ui bg-accent text-center text-white"
                    >
                      <span>
                        <span className="block font-display text-xl leading-none">{next.day}</span>
                        <span className="mt-0.5 block text-[0.6rem] font-semibold tracking-wide uppercase opacity-85">{next.month}</span>
                      </span>
                    </time>
                    <div className="min-w-0">
                      <p className="text-sm leading-snug font-semibold">{next.title}</p>
                      <p className="mt-1 text-xs text-muted">
                        {next.areaLabel} · <span className="font-semibold text-accent">{next.left}</span>
                      </p>
                    </div>
                  </div>
                  <div className="mt-4 h-1 overflow-hidden rounded-full bg-surface" aria-hidden>
                    <div
                      className="h-full rounded-full bg-accent"
                      style={{ width: `${Math.max(8, Math.min(100, 100 - (next.daysLeft / 45) * 100))}%` }}
                    />
                  </div>
                  <Link
                    href={`${href(site.locale, '')}#herramientas`}
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-ink hover:text-accent"
                  >
                    {site.dict.tools.calendarTitle}
                    <Icon name="arrowUpRight" className="size-3.5" />
                  </Link>
                </div>
              </div>
            )}

            {voice && (
              <figure className="c-float-in absolute bottom-0 -left-20 hidden w-[272px] xl:block" style={{ animationDelay: '0.8s' }}>
                <div className="float-y-slow rounded-card bg-ink/45 p-5 ring-1 ring-white/15 backdrop-blur-md [animation-delay:-4s]">
                  <p className="text-[0.65rem] font-semibold tracking-[0.12em] text-white/60 uppercase">{c.clientVoice}</p>
                  <blockquote className="mt-3 font-display text-[1.05rem] leading-snug text-white">«{voice.quote}»</blockquote>
                  <figcaption className="mt-4 flex items-center gap-3">
                    <InitialsAvatar name={voice.t.author} dark className="size-9 text-sm" />
                    <span className="text-xs leading-tight">
                      <span className="block font-semibold text-white">{voice.t.author}</span>
                      {voice.t.company && <span className="mt-0.5 block text-white/60">{voice.t.company}</span>}
                    </span>
                  </figcaption>
                </div>
              </figure>
            )}
          </div>
        </div>

        {shortcuts.length > 0 && (
          <nav aria-label={site.dict.common.serviceAreas} className="c-hero-shortcuts container-site relative pb-3 sm:pb-6">
            <ul className="-mx-5 flex snap-x gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:-mx-8 sm:px-8 lg:mx-0 lg:grid lg:grid-cols-3 lg:px-0 xl:grid-cols-4 [&::-webkit-scrollbar]:hidden">
              {shortcuts.map((s, i) => (
                <li key={s.href} className={`min-w-[72%] snap-start sm:min-w-[38%] lg:min-w-0 ${i === 2 ? 'lg:hidden xl:block' : ''}`}>
                  <Link
                    href={s.href}
                    className="group flex h-16 items-center gap-2.5 rounded-ui bg-white/10 pr-3.5 pl-2.5 text-[0.84rem] font-medium text-white ring-1 ring-white/15 backdrop-blur-md transition hover:bg-white/20 sm:text-sm lg:text-[0.84rem] xl:text-sm"
                  >
                    <span className="grid size-9 shrink-0 place-items-center rounded-dot bg-white/15">
                      <Icon name={s.icon} className="size-4" />
                    </span>
                    <span className="min-w-0 flex-1 truncate">{s.label}</span>
                    <Icon name="arrowUpRight" className="size-4 shrink-0 opacity-70 transition group-hover:rotate-45 group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
              <li className="min-w-[72%] snap-start sm:min-w-[38%] lg:min-w-0">
                <Link
                  href={href(site.locale, 'servicios')}
                  className="group flex h-16 items-center justify-between gap-3 rounded-ui bg-white pr-2.5 pl-5 text-sm font-semibold text-ink transition hover:bg-surface"
                >
                  {site.dict.common.allServices}
                  <span className="arrow-circle size-10 bg-accent text-white transition group-hover:rotate-45">
                    <Icon name="arrowUpRight" className="size-4" />
                  </span>
                </Link>
              </li>
            </ul>
          </nav>
        )}
      </div>
    </section>
  )
}

/** Cabecera compacta para páginas internas y fijas: texto a la izquierda y panel de foto redondeado. */
export function PageHero({
  crumbs,
  eyebrow,
  title,
  intro,
  media,
  photo,
  priority = true,
  aside,
  children,
}: {
  crumbs?: Crumb[]
  eyebrow?: ReactNode
  title: string
  intro?: string | null
  media?: number | Media | null
  photo?: DemoPhotoKey
  priority?: boolean
  /** Tarjeta flotante sobre la foto */
  aside?: ReactNode
  children?: ReactNode
}) {
  const long = (intro?.length ?? 0) > 260
  return (
    <section className="pt-2 sm:pt-3">
      <div className="c-pagehero frame on-dark relative isolate overflow-hidden bg-ink text-white lg:min-h-[580px]">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-40 -left-40 -z-10 size-[42rem] rounded-full bg-[radial-gradient(closest-side,rgba(36,84,245,0.32),transparent)]"
        />
        <div className="container-site relative flex pt-28 pb-10 sm:pt-36 lg:min-h-[580px] lg:items-end lg:pb-16">
          <div className="stagger-in lg:w-[52%] lg:pr-10">
            {crumbs && <Breadcrumbs items={crumbs} />}
            {eyebrow && <Eyebrow dark>{eyebrow}</Eyebrow>}
            <h1 className="display-lg mt-5 text-white">
              <Highlight text={title} dark />
            </h1>
            {intro && (
              <p className={`mt-5 max-w-2xl leading-relaxed text-white/70 ${long ? 'text-[0.95rem] sm:text-base' : 'text-base sm:text-lg'}`}>
                {intro}
              </p>
            )}
            {children && <div className="mt-8">{children}</div>}
          </div>
        </div>
        {(media || photo) && (
          <div className="c-pagehero-photo relative mx-2 mb-2 aspect-[16/10] overflow-hidden rounded-[18px] sm:mx-2.5 sm:mb-2.5 lg:absolute lg:inset-y-2.5 lg:right-2.5 lg:m-0 lg:aspect-auto lg:w-[43%]">
            <Photo
              media={media}
              demo={photo}
              size="wide"
              priority={priority}
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="ken-burns"
            />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-ink/25" />
            {aside && <div className="c-float-in absolute bottom-4 left-4 sm:bottom-6 sm:left-6" style={{ animationDelay: '0.45s' }}>{aside}</div>}
          </div>
        )}
      </div>
    </section>
  )
}
