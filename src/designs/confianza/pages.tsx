// Páginas fijas de C · Confianza: índice de servicios, ficha de servicio, equipo por grupos,
// biblioteca "Actualidad fiscal", artículo y contacto.
import Link from 'next/link'
import { Suspense } from 'react'
import { ButtonLink } from '@/components/ButtonLink'
import { plain } from '@/components/Highlight'
import { Icon } from '@/components/Icon'
import { hasMedia } from '@/components/Media'
import { Photo, hasPhoto } from '@/components/Photo'
import { RichText } from '@/components/RichText'
import { ServicesBar } from '@/components/ServicesNav'
import { WhatsAppMessage } from '@/components/WhatsApp'
import { deadlineItems } from '@/components/live/deadlines'
import { OfficeStatus } from '@/components/live/OfficeStatus'
import { reveal } from '@/components/motion/reveal'
import { ContactForm } from '@/app/(frontend)/[locale]/contacto/ContactForm'
import { fill, href, type Dictionary } from '@/i18n'
import { photoForPost, photoForService } from '@/lib/demo-photos'
import { bookingLink, whatsappHref, type ResolvedLink } from '@/lib/links'
import { getPageBySlug, getPosts } from '@/lib/payload'
import type { Site } from '@/lib/site'
import type { Service } from '@/payload-types'
import type { PageOverrides } from '../types'
import {
  AdvisorCard,
  ContactCard,
  DepartmentRows,
  FaqAccordion,
  FeaturedPost,
  OfficeFacts,
  PostRow,
  PostTile,
} from './blocks'
import { CalcPanel, Library, LibraryView, TeamDirectory } from './client'
import { copy } from './copy'
import { HeroPhoto, KpiCard, PageHero } from './hero'
import {
  DateTile,
  Eyebrow,
  StatusChip,
  TextLink,
  deadlineState,
  fmt,
  formatDate,
  readingMinutes,
  serif,
} from './ui'

type Props<K extends keyof PageOverrides> = Parameters<NonNullable<PageOverrides[K]>>[0]

const pad = (n: number) => String(n).padStart(2, '0')
const hasRich = (data: unknown) =>
  Boolean((data as { root?: { children?: unknown[] } } | null)?.root?.children?.length)
const categoryLabel = (dict: Dictionary, c: string) =>
  dict.blog.categories[c as keyof Dictionary['blog']['categories']] ?? c

function WhatsAppButton({
  href: wa,
  label = 'WhatsApp',
  variant = 'glass',
}: {
  href: string | null
  label?: string
  variant?: 'glass' | 'whatsapp' | 'outline'
}) {
  if (!wa) return null
  return (
    <ButtonLink
      link={{ href: wa, external: true, kind: 'whatsapp' }}
      label={label}
      variant={variant}
    />
  )
}

/** Banda oscura de cierre para páginas fijas. */
function PageCta({
  site,
  title,
  text,
  booking = site.booking,
}: {
  site: Site
  title: string
  text?: string
  booking?: ResolvedLink
}) {
  const wa = whatsappHref(site.settings.whatsappNumber, site.whatsappMessage)
  return (
    <section className="on-dark grid-lines relative overflow-hidden bg-ink text-white">
      <div className="container-site grid gap-12 py-16 sm:py-20 lg:grid-cols-[1.4fr_1fr] lg:items-center lg:gap-20">
        <div {...reveal('up')}>
          <h2 className={`${serif} text-[2rem] leading-[1.1] sm:text-[2.8rem]`}>{title}</h2>
          {text && (
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg">
              {text}
            </p>
          )}
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink link={booking} label={site.dict.nav.book} arrow={false} />
            <WhatsAppButton href={wa} />
          </div>
        </div>
        <div {...reveal('up', 1)}>
          <ContactCard site={site} />
        </div>
      </div>
    </section>
  )
}

// ─── /servicios ────────────────────────────────────────────────────────────────────────────────
function ServiceIndexCard({
  service,
  site,
  index,
}: {
  service: Service
  site: Site
  index: number
}) {
  const t = copy(site.locale)
  const demo = photoForService(service.slug)
  const features = service.features ?? []
  return (
    <Link
      href={href(site.locale, 'servicios', service.slug ?? '')}
      {...reveal('up', index % 3, 80)}
      className="group flex flex-col overflow-hidden rounded-card border border-line bg-white transition duration-300 hover:border-[#c9d3e3] hover:shadow-[0_30px_60px_-40px_rgba(11,31,63,0.5)]"
    >
      <span className="relative block aspect-[16/9] overflow-hidden bg-surface">
        {hasPhoto(service.image, demo) && (
          <Photo
            media={service.image}
            demo={demo}
            size="card"
            sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
            className="transition duration-700 group-hover:scale-[1.04]"
          />
        )}
        <span className="absolute inset-0 bg-gradient-to-t from-ink/50 to-transparent" />
        <span className="absolute bottom-4 left-4 grid size-11 place-items-center rounded-ui bg-white text-accent shadow-sm">
          <Icon name={service.icon ?? 'shield'} className="size-5" />
        </span>
        <span className="absolute top-4 right-4 rounded-[6px] bg-ink/70 px-2 py-0.5 text-xs font-semibold text-white tabular-nums backdrop-blur">
          {pad(index + 1)}
        </span>
      </span>
      <span className="flex flex-1 flex-col p-6">
        <span
          className={`${serif} text-[1.35rem] leading-snug text-ink transition group-hover:text-accent`}
        >
          {service.title}
        </span>
        {service.summary && (
          <span className="mt-2 block text-sm leading-relaxed text-muted">{service.summary}</span>
        )}
        {features.length > 0 && (
          <span className="mt-5 block border-t border-line pt-4">
            <span className="block text-[0.66rem] font-semibold tracking-[0.14em] text-muted uppercase">
              {t.scope}
            </span>
            <span className="mt-2.5 block space-y-1.5">
              {features.slice(0, 3).map((f, i) => (
                <span key={f.id ?? i} className="flex gap-2.5 text-[0.85rem] leading-snug text-ink">
                  <Icon
                    name="chevron"
                    className="mt-0.5 size-3.5 shrink-0 text-accent"
                    strokeWidth={2.4}
                  />
                  {f.text}
                </span>
              ))}
            </span>
            {features.length > 3 && (
              <span className="mt-2 block pl-6 text-xs text-muted">
                {fmt(t.more, { n: features.length - 3 })}
              </span>
            )}
          </span>
        )}
        <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-accent">
          {t.viewService}{' '}
          <Icon name="arrow" className="size-4 transition group-hover:translate-x-1" />
        </span>
      </span>
    </Link>
  )
}

/** Celda de agenda que completa la retícula del índice de servicios. */
function BookingTile({ site, count }: { site: Site; count: number }) {
  const t = copy(site.locale)
  const { dict } = site
  const wa = whatsappHref(site.settings.whatsappNumber, site.whatsappMessage)
  const sm = count % 2 === 1 ? '' : 'sm:col-span-2'
  const lg = ['lg:col-span-3', 'lg:col-span-2', 'lg:col-span-1'][count % 3]
  return (
    <div
      className={`on-dark grid-lines flex flex-col justify-between gap-8 overflow-hidden rounded-card bg-ink p-7 text-white sm:p-9 ${sm} ${lg}`}
    >
      <div>
        <p className="pill-label-dark mb-5">{dict.contact.optionBook}</p>
        <p className={`${serif} max-w-md text-[1.7rem] leading-tight sm:text-3xl`}>
          {t.stagesTitle.replace(/\*/g, '')}
        </p>
        <p className="mt-4 max-w-md text-sm leading-relaxed text-white/70">
          {dict.contact.optionBookText}
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <ButtonLink link={site.booking} label={dict.nav.book} arrow={false} />
        <WhatsAppButton href={wa} />
        <span className="w-full pt-2 text-xs text-white/60 sm:w-auto sm:pt-0">
          <OfficeStatus t={dict.tools} locale={site.locale} />
        </span>
      </div>
    </div>
  )
}

export function ServicesPage({ site, services, crumbs }: Props<'services'>) {
  const t = copy(site.locale)
  const { dict } = site
  const lines = services.reduce((n, s) => n + (s.features?.length ?? 0), 0)
  const departments = site.settings.departments ?? []
  const kpis = [
    { value: String(services.length), label: t.areas },
    ...(lines ? [{ value: String(lines), label: t.lines }] : []),
    ...(departments.length ? [{ value: String(departments.length), label: t.departments }] : []),
  ]
  return (
    <>
      <PageHero
        crumbs={crumbs}
        eyebrow={dict.services.eyebrow}
        title={dict.services.title}
        intro={dict.services.intro}
        actions={<ButtonLink link={site.booking} label={dict.nav.book} arrow={false} />}
        aside={<HeroPhoto demo="meeting-laptops" card={<KpiCard items={kpis} />} />}
      />
      <section className="bg-white py-16 sm:py-20">
        <div className="container-site">
          <div className="mb-10 flex flex-col gap-4 border-b border-line pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <Eyebrow className="mb-4">{t.serviceIndex}</Eyebrow>
              <h2 className={`${serif} text-[1.9rem] leading-tight text-ink sm:text-4xl`}>
                {dict.common.allServices}
              </h2>
            </div>
            <p className="text-sm text-muted tabular-nums">
              {pad(services.length)} · {t.areas}
            </p>
          </div>
          {services.length ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((s, i) => (
                <ServiceIndexCard key={s.id} service={s} site={site} index={i} />
              ))}
              <BookingTile site={site} count={services.length} />
            </div>
          ) : (
            <p className="text-muted">{dict.services.empty}</p>
          )}
        </div>
      </section>
      <section id="agendar" className="on-dark grid-lines bg-ink text-white">
        <div className="container-site grid gap-12 py-16 sm:py-24 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
          <div {...reveal('up')} className="flex flex-col">
            <p className="pill-label-dark mb-5">{dict.contact.optionBook}</p>
            <h2 className={`${serif} text-[2rem] leading-[1.1] sm:text-[2.6rem]`}>
              {dict.contact.departmentsTitle}
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-white/70 sm:text-lg">
              {dict.contact.optionBookText}
            </p>
            <div className="mt-10 border-t border-white/10 pt-8 lg:mt-auto">
              <OfficeFacts site={site} />
            </div>
          </div>
          <DepartmentRows site={site} all />
        </div>
      </section>
    </>
  )
}

// ─── /servicios/[slug] ─────────────────────────────────────────────────────────────────────────
export async function ServicePage({ site, service, crumbs }: Props<'service'>) {
  const t = copy(site.locale)
  const { dict, settings, locale } = site
  const waMessage =
    service.whatsappMessage || fill(dict.whatsapp.service, { service: service.title })
  const wa = whatsappHref(settings.whatsappNumber, waMessage)
  const booking = bookingLink(settings, locale, service.bookingUrl)
  const current = href(locale, 'servicios', service.slug ?? '')
  const links = site.serviceLinks
  const idx = links.findIndex((l) => l.href === current)
  const related = (await getPosts(locale, { limit: 60 }))
    .filter(
      (p) =>
        (typeof p.relatedService === 'object' ? p.relatedService?.id : p.relatedService) ===
        service.id,
    )
    .slice(0, 3)
  const features = service.features ?? []
  const faq = service.faq ?? []
  // Método de trabajo: los pasos numerados de la línea de tiempo de la portada (si existen).
  const home = await getPageBySlug('inicio', locale)
  const method = home?.layout?.find(
    (b): b is Extract<NonNullable<typeof home.layout>[number], { blockType: 'timeline' }> =>
      b.blockType === 'timeline' &&
      !!b.items?.length &&
      b.items.every((i) => /^\d+$/.test((i.year ?? '').trim())),
  )
  const sections = [
    hasRich(service.body) && { id: 'resumen', label: t.overview },
    features.length > 0 && { id: 'alcance', label: t.scope },
    method && { id: 'metodo', label: method.eyebrow || plain(method.title) },
    faq.length > 0 && { id: 'preguntas', label: dict.common.faq },
    related.length > 0 && { id: 'publicaciones', label: t.related },
  ].filter((s): s is { id: string; label: string } => !!s)
  const prev = idx >= 0 && links.length > 1 ? links[(idx - 1 + links.length) % links.length] : null
  const next = idx >= 0 && links.length > 1 ? links[(idx + 1) % links.length] : null
  const sectionHead = (id: string, label: string, title?: string) => (
    <div className="mb-6">
      <Eyebrow>{label}</Eyebrow>
      {title && (
        <h2 className={`${serif} mt-4 text-[1.7rem] leading-tight text-ink sm:text-3xl`}>
          {title}
        </h2>
      )}
    </div>
  )

  return (
    <>
      <WhatsAppMessage message={waMessage} />
      <PageHero
        crumbs={crumbs}
        eyebrow={idx >= 0 ? `${t.sheet} · ${pad(idx + 1)} / ${pad(links.length)}` : t.sheet}
        title={service.title}
        intro={service.summary}
        actions={
          <>
            <ButtonLink link={booking} label={dict.common.bookThisService} arrow={false} />
            <WhatsAppButton href={wa} />
          </>
        }
        aside={
          <HeroPhoto
            media={service.image}
            demo={photoForService(service.slug)}
            card={
              <div className="flex items-center gap-3 pr-2">
                <span className="grid size-11 shrink-0 place-items-center rounded-ui bg-accent text-white">
                  <Icon name={service.icon ?? 'shield'} className="size-5" />
                </span>
                <span>
                  <span className="block text-[0.66rem] font-semibold tracking-[0.12em] text-muted uppercase">
                    {t.area}
                  </span>
                  <span className={`${serif} block text-base leading-tight`}>{service.title}</span>
                  {features.length > 0 && (
                    <span className="mt-0.5 block text-xs text-muted">
                      {fmt(t.serviceLines, { n: features.length })}
                    </span>
                  )}
                </span>
              </div>
            }
          />
        }
      />

      <div className="border-b border-line bg-white xl:hidden">
        <ServicesBar links={links} current={current} label={dict.common.serviceAreas} />
      </div>

      <section className="bg-white py-12 sm:py-16">
        <div className="container-site grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Navegación lateral (escritorio grande) */}
          <aside className="hidden xl:col-span-3 xl:block">
            <div className="sticky top-28 space-y-8">
              <nav aria-label={dict.common.serviceAreas}>
                <p className="mb-3 text-[0.68rem] font-semibold tracking-[0.14em] text-muted uppercase">
                  {dict.common.serviceAreas}
                </p>
                <ul className="border-l border-line">
                  {links.map((l, i) => {
                    const on = l.href === current
                    return (
                      <li key={l.href}>
                        <Link
                          href={l.href}
                          aria-current={on ? 'page' : undefined}
                          className={`-ml-px flex items-baseline gap-3 border-l-2 py-2 pl-4 text-sm transition ${
                            on
                              ? 'border-accent font-semibold text-ink'
                              : 'border-transparent text-muted hover:border-line hover:text-ink'
                          }`}
                        >
                          <span className="text-[0.66rem] tabular-nums opacity-70">
                            {pad(i + 1)}
                          </span>
                          {l.label}
                        </Link>
                      </li>
                    )
                  })}
                </ul>
                <TextLink href={href(locale, 'servicios')} className="mt-4">
                  {dict.common.allServices}
                </TextLink>
              </nav>
              {sections.length > 1 && (
                <nav aria-label={t.onThisPage} className="border-t border-line pt-6">
                  <p className="mb-3 text-[0.68rem] font-semibold tracking-[0.14em] text-muted uppercase">
                    {t.onThisPage}
                  </p>
                  <ul className="space-y-2 text-sm">
                    {sections.map((s) => (
                      <li key={s.id}>
                        <a href={`#${s.id}`} className="text-ink/75 hover:text-accent">
                          {s.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              )}
            </div>
          </aside>

          {/* Contenido de la ficha */}
          <div className="min-w-0 space-y-14 lg:col-span-8 xl:col-span-6">
            {hasRich(service.body) && (
              <section id="resumen" className="scroll-mt-28">
                {sectionHead('resumen', t.overview)}
                <div className="cz-editorial">
                  <RichText data={service.body} />
                </div>
              </section>
            )}
            {features.length > 0 && (
              <section id="alcance" className="scroll-mt-28">
                {sectionHead('alcance', t.scope, dict.common.whatWeDo)}
                <ol
                  className="grid overflow-hidden rounded-card border border-line bg-line sm:grid-cols-2"
                  style={{ gap: 1 }}
                >
                  {features.map((f, i) => (
                    <li
                      key={f.id ?? i}
                      {...reveal('fade', i, 50)}
                      className="flex gap-4 bg-white p-5"
                    >
                      <span className="grid size-8 shrink-0 place-items-center rounded-full bg-accent-soft text-accent">
                        <Icon name="chevron" className="size-3.5" strokeWidth={2.6} />
                      </span>
                      <span>
                        <span className="block text-[0.66rem] font-semibold text-muted tabular-nums">
                          {pad(i + 1)}
                        </span>
                        <span className="mt-0.5 block text-[0.95rem] leading-snug font-medium text-ink">
                          {f.text}
                        </span>
                      </span>
                    </li>
                  ))}
                </ol>
              </section>
            )}
            {method?.items && (
              <section id="metodo" className="scroll-mt-28">
                {sectionHead('metodo', method.eyebrow || t.phase, plain(method.title))}
                <ol className="relative grid gap-6 sm:grid-cols-2">
                  {method.items.map((m, i) => (
                    <li
                      key={m.id ?? i}
                      {...reveal('up', i, 70)}
                      className="relative flex gap-4 rounded-card border border-line p-5"
                    >
                      <span className="grid size-9 shrink-0 place-items-center rounded-full border border-accent text-xs font-semibold text-accent tabular-nums">
                        {m.year}
                      </span>
                      <span>
                        <span className={`${serif} block text-lg leading-snug text-ink`}>
                          {m.title}
                        </span>
                        {m.text && (
                          <span className="mt-1 block text-sm leading-relaxed text-muted">
                            {m.text}
                          </span>
                        )}
                      </span>
                    </li>
                  ))}
                </ol>
              </section>
            )}
            {faq.length > 0 && (
              <section id="preguntas" className="scroll-mt-28">
                {sectionHead('preguntas', dict.common.faq)}
                <FaqAccordion items={faq} name={`faq-${service.id}`} />
              </section>
            )}
            {related.length > 0 && (
              <section id="publicaciones" className="scroll-mt-28">
                {sectionHead('publicaciones', t.related)}
                <ul className="divide-y divide-line border-y border-line">
                  {related.map((p) => (
                    <li key={p.id}>
                      <PostRow post={p} site={site} excerpt={false} />
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>

          {/* Ficha de agenda */}
          <aside className="lg:col-span-4 xl:col-span-3">
            <div className="space-y-4 lg:sticky lg:top-28">
              <div className="on-dark grid-lines overflow-hidden rounded-card bg-ink p-6 text-white">
                <p className="text-[0.68rem] font-semibold tracking-[0.14em] text-[#9db7ff] uppercase">
                  {dict.contact.optionBook}
                </p>
                <p className={`${serif} mt-3 text-xl leading-snug`}>
                  {dict.common.bookThisService}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-white/70">
                  {dict.contact.optionBookText}
                </p>
                <div className="mt-6 grid gap-2">
                  <a
                    href={booking.href}
                    {...(booking.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    data-track="booking-service"
                    className="btn-accent w-full"
                  >
                    <Icon name="calendar" className="size-4" />
                    {dict.nav.book}
                  </a>
                  {wa && (
                    <a
                      href={wa}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-track="whatsapp-service"
                      className="btn-whatsapp w-full"
                    >
                      <Icon name="whatsapp" className="size-4" />
                      WhatsApp
                    </a>
                  )}
                </div>
                <p className="mt-5 border-t border-white/10 pt-4 text-xs text-white/70">
                  <OfficeStatus t={dict.tools} locale={locale} />
                </p>
              </div>
              {settings.phones && settings.phones.length > 0 && (
                <div className="rounded-card border border-line p-5 text-sm">
                  <p className="text-[0.68rem] font-semibold tracking-[0.14em] text-muted uppercase">
                    {dict.contact.phone}
                  </p>
                  {settings.phones.map((p) => (
                    <a
                      key={p.id ?? p.number}
                      href={`tel:${p.number.replace(/[^\d+]/g, '')}`}
                      className="mt-2 flex items-center gap-2 font-semibold text-ink tabular-nums hover:text-accent"
                    >
                      <Icon name="phone" className="size-4 text-accent" />
                      {p.number}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </aside>
        </div>

        {prev && next && (
          <div className="container-site mt-16">
            <nav
              aria-label={`${dict.common.prevArea} / ${dict.common.nextArea}`}
              className="grid overflow-hidden rounded-card border border-line bg-line sm:grid-cols-2"
              style={{ gap: 1 }}
            >
              <Link
                href={prev.href}
                className="group flex items-center gap-4 bg-white p-6 transition hover:bg-surface"
              >
                <Icon
                  name="arrow"
                  className="size-5 rotate-180 text-accent transition group-hover:-translate-x-1"
                />
                <span>
                  <span className="block text-[0.68rem] font-semibold tracking-[0.14em] text-muted uppercase">
                    {dict.common.prevArea}
                  </span>
                  <span className={`${serif} mt-1 block text-lg text-ink`}>{prev.label}</span>
                </span>
              </Link>
              <Link
                href={next.href}
                className="group flex items-center justify-end gap-4 bg-white p-6 text-right transition hover:bg-surface"
              >
                <span>
                  <span className="block text-[0.68rem] font-semibold tracking-[0.14em] text-muted uppercase">
                    {dict.common.nextArea}
                  </span>
                  <span className={`${serif} mt-1 block text-lg text-ink`}>{next.label}</span>
                </span>
                <Icon
                  name="arrow"
                  className="size-5 text-accent transition group-hover:translate-x-1"
                />
              </Link>
            </nav>
          </div>
        )}
      </section>
    </>
  )
}

/** La última celda de una retícula de 2 (tableta) / 3 o 2 (escritorio) columnas ocupa el hueco que queda. */
function lastSpan(n: number) {
  const sm = n % 2 ? 'sm:col-span-2' : ''
  const lg =
    n % 2 === 0 && n % 3
      ? 'lg:col-span-1'
      : ['lg:col-span-1', 'lg:col-span-3', 'lg:col-span-2'][n % 3]
  return `${sm} ${lg}`
}

// ─── /equipo ───────────────────────────────────────────────────────────────────────────────────
export function TeamPage({ site, groups, crumbs }: Props<'team'>) {
  const t = copy(site.locale)
  const { dict } = site
  const withPeople = groups.filter((g) => g.people.length > 0)
  const others = groups.filter((g) => g.people.length === 0 && g.group)
  const total = groups.reduce((n, g) => n + g.people.length, 0)
  const areas = groups.filter((g) => g.group).length
  return (
    <>
      <PageHero
        crumbs={crumbs}
        eyebrow={dict.team.badge}
        title={dict.team.title}
        intro={dict.team.intro}
        actions={<ButtonLink link={site.booking} label={dict.nav.book} arrow={false} />}
        aside={
          <HeroPhoto
            demo="kickoff-room"
            card={
              total > 0 ? (
                <KpiCard
                  items={[
                    { value: String(total), label: fmt(t.professionals, { n: '' }).trim() },
                    ...(areas ? [{ value: String(areas), label: t.teamAreas }] : []),
                  ]}
                />
              ) : undefined
            }
          />
        }
      />
      <section className="bg-white py-16 sm:py-20">
        <div className="container-site">
          {groups.length === 0 || total === 0 ? (
            <p className="text-muted">{dict.team.empty}</p>
          ) : (
            <TeamDirectory
              label={dict.team.eyebrow}
              allLabel={dict.blog.categories.all}
              groups={withPeople.map(({ group, people }) => ({
                id: String(group?.id ?? 'none'),
                name: group?.name ?? dict.team.eyebrow,
                description: group?.description,
                count: people.length,
              }))}
              filler={
                <div className="on-dark grid-lines flex h-full min-h-[220px] w-full flex-col justify-between gap-6 rounded-card bg-ink p-6 text-white">
                  <p className={`${serif} text-xl leading-snug sm:text-2xl`}>
                    {dict.contact.title}
                  </p>
                  <div>
                    <p className="mb-4 hidden text-sm leading-relaxed text-white/70 sm:block">
                      {dict.contact.optionTalkText}
                    </p>
                    <ButtonLink link={site.booking} label={dict.nav.book} arrow={false} />
                  </div>
                </div>
              }
              items={withPeople.flatMap(({ group, people }) =>
                people.map((p, i) => ({
                  id: p.id,
                  group: String(group?.id ?? 'none'),
                  node: <AdvisorCard person={p} site={site} index={i} />,
                })),
              )}
            />
          )}
        </div>
      </section>
      {others.length > 0 && (
        <section className="border-t border-line bg-surface py-16 sm:py-20">
          <div className="container-site">
            <h2 className={`${serif} mb-8 text-[1.75rem] leading-tight text-ink sm:text-3xl`}>
              {t.otherAreas}
            </h2>
            <ul
              className={`grid overflow-hidden rounded-card border border-line bg-line sm:grid-cols-2 ${others.length % 2 === 0 && others.length % 3 ? '' : 'lg:grid-cols-3'}`}
              style={{ gap: 1 }}
            >
              {others.map(({ group }, i) => (
                <li
                  key={group!.id}
                  {...reveal('fade', i, 60)}
                  className={`bg-white p-6 ${i === others.length - 1 ? lastSpan(others.length) : ''}`}
                >
                  <p className={`${serif} text-lg text-ink`}>{group!.name}</p>
                  {group!.description && (
                    <p className="mt-2 text-sm leading-relaxed text-muted">{group!.description}</p>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
      <PageCta site={site} title={dict.contact.title} text={dict.contact.optionTalkText} />
    </>
  )
}

// ─── /blog ─────────────────────────────────────────────────────────────────────────────────────
const blogCategories = ['all', 'noticias', 'articulos', 'actividades'] as const

function DeadlinesMini({
  site,
  count = 4,
  area,
  title,
}: {
  site: Site
  count?: number
  area?: 'fiscal' | 'laboral'
  title?: string
}) {
  const t = copy(site.locale)
  const items = deadlineItems(site, area ? 18 : count)
    .filter((d) => !area || d.area === area)
    .slice(0, count)
  if (!items.length) return null
  const label = { urgent: t.urgent, soon: t.soon, scheduled: t.scheduled }
  return (
    <div className="rounded-card border border-line bg-white p-5">
      <p className="flex items-center gap-2 text-sm font-semibold text-ink">
        <Icon name="calendar" className="size-4 text-accent" />
        {title ?? site.dict.tools.calendarTitle}
      </p>
      <ul className="mt-4 space-y-3">
        {items.map((d) => (
          <li key={d.key} className="flex items-center gap-3">
            <DateTile d={d} size="sm" />
            <span className="min-w-0 flex-1">
              <span className="block text-[0.8rem] leading-snug font-medium text-ink">
                {d.title}
              </span>
              <span className="mt-1 flex items-center gap-2 text-xs text-muted">
                {d.left}
                {deadlineState(d) === 'urgent' && (
                  <StatusChip state="urgent">{label.urgent}</StatusChip>
                )}
              </span>
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-4 border-t border-line pt-3 text-[0.7rem] leading-relaxed text-muted">
        {site.dict.tools.calendarNote}
      </p>
    </div>
  )
}

export function BlogPage({ site, posts, crumbs }: Props<'blog'>) {
  const t = copy(site.locale)
  const { dict } = site
  const [first, ...rest] = posts
  const counts = (c: string) =>
    c === 'all' ? posts.length : posts.filter((p) => p.category === c).length
  const filterProps = {
    label: dict.blog.eyebrow,
    empty: dict.blog.empty,
    categories: blogCategories.map((value) => ({
      value,
      label: dict.blog.categories[value],
      count: counts(value),
    })),
    items: posts.map((p) => ({
      id: p.id,
      category: p.category,
      node: <PostRow post={p} site={site} />,
    })),
  }
  const wa = whatsappHref(site.settings.whatsappNumber, site.whatsappMessage)
  return (
    <>
      <PageHero
        crumbs={crumbs}
        eyebrow={t.insights}
        title={dict.blog.title}
        intro={dict.blog.intro}
        aside={
          <HeroPhoto
            demo="laptop-pen"
            card={
              posts.length ? (
                <KpiCard
                  items={[
                    { value: String(posts.length), label: fmt(t.publications, { n: '' }).trim() },
                    ...(first?.publishedAt
                      ? [
                          {
                            value: formatDate(first.publishedAt, site.locale, {
                              day: 'numeric',
                              month: 'short',
                            })!.replace('.', ''),
                            label: dict.blog.latest,
                          },
                        ]
                      : []),
                  ]}
                />
              ) : undefined
            }
          />
        }
      />

      {first && (
        <section className="bg-white pt-14 pb-6 sm:pt-20">
          <div className="container-site grid gap-8 lg:grid-cols-[1.25fr_1fr] lg:gap-12">
            <div {...reveal('up')}>
              <FeaturedPost post={first} site={site} />
            </div>
            {rest.length > 0 && (
              <div {...reveal('up', 1)} className="hidden lg:block">
                <p className="mb-2 text-[0.68rem] font-semibold tracking-[0.14em] text-muted uppercase">
                  {dict.blog.latest}
                </p>
                <ul className="divide-y divide-line border-y border-line">
                  {rest.slice(0, 3).map((p) => (
                    <li key={p.id}>
                      <PostRow post={p} site={site} thumb={false} />
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>
      )}

      <section className="bg-white py-14 sm:py-20">
        <div className="container-site grid gap-10 lg:grid-cols-[1fr_320px] lg:gap-14">
          <div className="min-w-0">
            <h2 className={`${serif} mb-6 text-[1.75rem] leading-tight text-ink sm:text-3xl`}>
              {dict.blog.eyebrow}
            </h2>
            <Suspense fallback={<LibraryView {...filterProps} />}>
              <Library {...filterProps} />
            </Suspense>
          </div>
          <aside className="space-y-4">
            <div className="space-y-4 lg:sticky lg:top-28">
              <DeadlinesMini site={site} />
              <div className="on-dark grid-lines rounded-card bg-ink p-5 text-white">
                <p className={`${serif} text-lg leading-snug`}>{t.noAnswer}</p>
                <p className="mt-2 text-sm leading-relaxed text-white/70">{t.noAnswerText}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  <WhatsAppButton href={wa} variant="whatsapp" />
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}

// ─── /blog/[slug] ──────────────────────────────────────────────────────────────────────────────
export function PostPage({ site, post, related, crumbs }: Props<'post'>) {
  const t = copy(site.locale)
  const { dict, locale } = site
  const date = formatDate(post.publishedAt, locale)
  const author = post.author && typeof post.author === 'object' ? post.author : null
  const service =
    post.relatedService && typeof post.relatedService === 'object' ? post.relatedService : null
  const category = categoryLabel(dict, post.category)
  const gallery = (post.gallery ?? []).filter(hasMedia)
  const minutes = readingMinutes(post.content)
  const waMessage = fill(dict.whatsapp.post, { title: post.title })
  const wa = whatsappHref(site.settings.whatsappNumber, waMessage)
  // Fechas clave: solo si el artículo trata de obligaciones fiscales o laborales.
  const area =
    service?.slug === 'fiscal-y-tributario'
      ? 'fiscal'
      : service?.slug === 'recursos-humanos'
        ? 'laboral'
        : undefined
  const keyDates =
    post.category !== 'actividades' &&
    (area || /calendario|vencim|decimo|itbms/.test(post.slug ?? ''))
  const serviceBooking = service
    ? bookingLink(site.settings, locale, service.bookingUrl)
    : site.booking
  // Calculadora en línea cuando el artículo trata de un cálculo (décimo tercer mes o ITBMS).
  const slug = post.slug ?? ''
  const calc = /decimo|xiii/.test(slug)
    ? ('xiii' as const)
    : /itbms|factura/.test(slug)
      ? ('itbms' as const)
      : null

  return (
    <article>
      <WhatsAppMessage message={waMessage} />
      <PageHero
        crumbs={crumbs}
        eyebrow={category}
        title={post.title}
        intro={post.excerpt}
        aside={
          <HeroPhoto
            media={post.cover}
            demo={photoForPost(post.slug)}
            card={
              <dl className="flex gap-5 text-xs">
                {date && (
                  <div>
                    <dt className="text-muted">{dict.common.publishedOn}</dt>
                    <dd className="mt-0.5 font-semibold text-ink">
                      <time dateTime={post.publishedAt ?? undefined}>{date}</time>
                    </dd>
                  </div>
                )}
                <div>
                  <dt className="sr-only">{t.read}</dt>
                  <dd className="mt-0.5 flex items-center gap-1.5 pt-3.5 font-semibold text-ink">
                    <Icon name="clock" className="size-3.5 text-accent" />
                    {fmt(t.minRead, { n: minutes })}
                  </dd>
                </div>
              </dl>
            }
          />
        }
      >
        {author && (
          <p className="mt-6 text-sm text-white/70">
            {dict.common.by} <span className="font-semibold text-white">{author.name}</span>
            {author.role && <span className="text-white/50"> · {author.role}</span>}
          </p>
        )}
      </PageHero>

      <div className="bg-white py-14 sm:py-20">
        <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="min-w-0 lg:col-span-8">
            <div className="cz-article mx-auto max-w-[42rem]">
              <RichText data={post.content} />
            </div>

            {calc && (
              <div className="mx-auto mt-12 max-w-[42rem] rounded-card border border-line bg-surface/60 p-6 sm:p-8">
                <CalcPanel t={dict.tools} locale={locale} show={[calc]} title={t.calculators} />
              </div>
            )}

            {gallery.length > 0 && (
              <div className="mx-auto mt-14 max-w-[42rem]">
                <h2 className={`${serif} mb-6 text-2xl text-ink`}>{dict.common.gallery}</h2>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {gallery.map((m) => (
                    <div
                      key={m.id}
                      className="relative aspect-square overflow-hidden rounded-card-sm ring-1 ring-line"
                    >
                      <Photo media={m} size="card" sizes="(min-width: 640px) 25vw, 50vw" />
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="mx-auto mt-12 flex max-w-[42rem] flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
              <Link
                href={href(locale, 'blog')}
                className="group inline-flex items-center gap-2 text-sm font-semibold text-ink hover:text-accent"
              >
                <Icon
                  name="arrow"
                  className="size-4 rotate-180 transition group-hover:-translate-x-1"
                />
                {dict.common.back}
              </Link>
              <WhatsAppButton href={wa} label={dict.common.writeWhatsApp} variant="outline" />
            </div>
          </div>

          <aside className="space-y-4 lg:col-span-4">
            <div className="space-y-4 lg:sticky lg:top-28">
              {keyDates && <DeadlinesMini site={site} count={4} area={area} title={t.keyDates} />}
              {service ? (
                <div className="on-dark grid-lines rounded-card bg-ink p-6 text-white">
                  <p className="text-[0.68rem] font-semibold tracking-[0.14em] text-[#9db7ff] uppercase">
                    {t.relatedService}
                  </p>
                  <Link
                    href={href(locale, 'servicios', service.slug ?? '')}
                    className="group mt-4 flex items-center gap-3"
                  >
                    <span className="grid size-10 shrink-0 place-items-center rounded-ui bg-white/10 text-[#9db7ff]">
                      <Icon name={service.icon ?? 'shield'} className="size-5" />
                    </span>
                    <span className={`${serif} text-lg leading-snug group-hover:text-[#9db7ff]`}>
                      {service.title}
                    </span>
                  </Link>
                  {service.summary && (
                    <p className="mt-3 text-sm leading-relaxed text-white/70">{service.summary}</p>
                  )}
                  <div className="mt-5 grid gap-2">
                    <a
                      href={serviceBooking.href}
                      {...(serviceBooking.external
                        ? { target: '_blank', rel: 'noopener noreferrer' }
                        : {})}
                      data-track="booking-post"
                      className="btn-accent w-full"
                    >
                      <Icon name="calendar" className="size-4" />
                      {dict.common.bookThisService}
                    </a>
                  </div>
                </div>
              ) : (
                <div className="on-dark grid-lines rounded-card bg-ink p-6 text-white">
                  <p className={`${serif} text-lg leading-snug`}>{t.noAnswer}</p>
                  <p className="mt-2 text-sm leading-relaxed text-white/70">{t.noAnswerText}</p>
                  <div className="mt-5">
                    <ButtonLink link={site.booking} label={dict.nav.book} arrow={false} />
                  </div>
                </div>
              )}
            </div>
          </aside>
        </div>
      </div>

      {related.length > 0 && (
        <section className="border-t border-line bg-surface py-14 sm:py-20">
          <div className="container-site">
            <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <h2 className={`${serif} text-[1.75rem] leading-tight text-ink sm:text-3xl`}>
                {t.keepReading}
              </h2>
              <TextLink href={href(locale, 'blog')}>{t.allPosts}</TextLink>
            </div>
            <div className="grid gap-5 md:grid-cols-3">
              {related.map((p, i) => (
                <div key={p.id} {...reveal('up', i, 80)}>
                  <PostTile post={p} site={site} />
                </div>
              ))}
              {related.length < 3 && (
                <Link
                  href={href(locale, 'blog')}
                  className={`group on-dark grid-lines flex min-h-[220px] flex-col justify-between rounded-card bg-ink p-6 text-white ${related.length === 1 ? 'md:col-span-2' : ''}`}
                >
                  <span className="text-[0.68rem] font-semibold tracking-[0.14em] text-[#9db7ff] uppercase">
                    {t.insights}
                  </span>
                  <span className={`${serif} text-2xl leading-snug`}>{t.allPosts}</span>
                  <span className="grid size-11 place-items-center rounded-full bg-white text-accent transition group-hover:translate-x-1">
                    <Icon name="arrow" className="size-5" />
                  </span>
                </Link>
              )}
            </div>
          </div>
        </section>
      )}
    </article>
  )
}

// ─── /contacto ─────────────────────────────────────────────────────────────────────────────────
export function ContactPage({ site, services, crumbs }: Props<'contact'>) {
  const t = copy(site.locale)
  const { dict, settings, booking, locale } = site
  const c = dict.contact
  const wa = whatsappHref(settings.whatsappNumber, site.whatsappMessage)
  const channels = [
    {
      icon: 'calendar',
      title: c.optionBook,
      text: c.optionBookText,
      link: booking,
      label: dict.nav.book,
    },
    {
      icon: 'talent',
      title: c.optionTalk,
      text: c.optionTalkText,
      link: { href: '#mensaje', external: false, kind: 'internal' as const },
      label: c.formTitle,
    },
    ...(wa
      ? [
          {
            icon: 'whatsapp',
            title: c.optionWhatsApp,
            text: c.optionWhatsAppText,
            link: { href: wa, external: true, kind: 'whatsapp' as const },
            label: 'WhatsApp',
          },
        ]
      : []),
  ]
  const offices = settings.offices ?? []

  return (
    <>
      <PageHero
        crumbs={crumbs}
        eyebrow={c.eyebrow}
        title={c.title}
        intro={c.intro}
        actions={
          <>
            <ButtonLink link={booking} label={dict.nav.book} arrow={false} />
            <WhatsAppButton href={wa} />
          </>
        }
        aside={
          <HeroPhoto
            demo="office-corridor"
            card={
              <div className="text-sm">
                <p className="text-[0.66rem] font-semibold tracking-[0.12em] text-muted uppercase">
                  {t.hours}
                </p>
                <p className="mt-1.5 font-semibold text-ink">
                  <OfficeStatus t={dict.tools} locale={locale} />
                </p>
                {settings.hours && <p className="mt-1 text-xs text-muted">{settings.hours}</p>}
              </div>
            }
          />
        }
      />

      <section className="bg-white py-14 sm:py-20">
        <div className="container-site">
          <SectionLabel>{t.channels}</SectionLabel>
          <div
            className="grid overflow-hidden rounded-card border border-line bg-line md:grid-cols-3"
            style={{ gap: 1 }}
          >
            {channels.map((o, i) => (
              <div
                key={o.title}
                {...reveal('fade', i, 70)}
                className="flex flex-col bg-white p-6 sm:p-8"
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`grid size-11 place-items-center rounded-ui ${o.icon === 'whatsapp' ? 'bg-whatsapp text-ink' : 'bg-accent-soft text-accent'}`}
                  >
                    <Icon name={o.icon} className="size-5" />
                  </span>
                  <span className="text-xs font-semibold text-muted tabular-nums">
                    {pad(i + 1)}
                  </span>
                </div>
                <h2 className={`${serif} mt-6 text-xl leading-tight text-ink`}>{o.title}</h2>
                <p className="mt-2 mb-7 text-sm leading-relaxed text-muted">{o.text}</p>
                <ButtonLink
                  link={o.link}
                  label={o.label}
                  variant={i === 0 ? 'accent' : o.link.kind === 'whatsapp' ? 'whatsapp' : 'outline'}
                  arrow={false}
                  className="mt-auto"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="on-dark grid-lines bg-ink text-white">
        <div className="container-site grid gap-12 py-16 sm:py-20 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
          <div {...reveal('up')}>
            <p className="pill-label-dark mb-5">{t.departments}</p>
            <h2 className={`${serif} text-[2rem] leading-[1.1] sm:text-[2.6rem]`}>
              {c.departmentsTitle}
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-white/70 sm:text-lg">
              {c.departmentsIntro}
            </p>
          </div>
          <DepartmentRows site={site} all whatsappFirst />
        </div>
      </section>

      <section id="mensaje" className="scroll-mt-24 bg-surface py-16 sm:py-24">
        <div className="container-site grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="rounded-card border border-line bg-white p-6 sm:p-10 lg:col-span-7">
            <Eyebrow>{c.optionTalk}</Eyebrow>
            <h2 className={`${serif} mt-4 mb-8 text-[1.9rem] leading-tight text-ink sm:text-4xl`}>
              {c.formTitle}
            </h2>
            <ContactForm
              locale={locale}
              labels={c.form}
              services={services.map((s) => s.title)}
              privacyHref={href(locale, 'privacidad')}
            />
          </div>

          <aside className="space-y-5 lg:col-span-5">
            <div className="on-dark overflow-hidden rounded-card bg-ink text-white">
              <div className="relative aspect-[16/8]">
                <Photo demo="building-glass" alt="" sizes="(min-width: 1024px) 40vw, 100vw" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink to-ink/10" />
                <p className="absolute bottom-4 left-6 text-[0.68rem] font-semibold tracking-[0.14em] text-[#9db7ff] uppercase">
                  {c.infoTitle}
                </p>
              </div>
              <div className="p-6 sm:p-7">
                <p className={`${serif} text-xl leading-snug`}>
                  {settings.officeName || c.mainOffice}
                </p>
                <dl className="mt-5 space-y-4 text-sm text-white/75">
                  {settings.address && (
                    <div className="flex gap-3">
                      <Icon name="pin" className="mt-0.5 size-4.5 shrink-0 text-[#9db7ff]" />
                      <div>
                        <dt className="sr-only">{c.address}</dt>
                        <dd className="leading-relaxed whitespace-pre-line">{settings.address}</dd>
                        {settings.mapsUrl && (
                          <a
                            href={settings.mapsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-2 inline-flex items-center gap-1.5 font-semibold text-white underline-offset-4 hover:underline"
                          >
                            {c.howToArrive} <Icon name="arrowUpRight" className="size-3.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  )}
                  {settings.phones && settings.phones.length > 0 && (
                    <div className="flex gap-3">
                      <Icon name="phone" className="mt-0.5 size-4.5 shrink-0 text-[#9db7ff]" />
                      <div>
                        <dt className="sr-only">{c.phone}</dt>
                        {settings.phones.map((p) => (
                          <dd key={p.id ?? p.number} className="tabular-nums">
                            <a
                              href={`tel:${p.number.replace(/[^\d+]/g, '')}`}
                              className="hover:text-white"
                            >
                              {p.number}
                            </a>
                          </dd>
                        ))}
                      </div>
                    </div>
                  )}
                  {settings.email && (
                    <div className="flex gap-3">
                      <Icon name="mail" className="mt-0.5 size-4.5 shrink-0 text-[#9db7ff]" />
                      <div>
                        <dt className="sr-only">{c.email}</dt>
                        <dd>
                          <a
                            href={`mailto:${settings.email}`}
                            className="[overflow-wrap:anywhere] hover:text-white"
                          >
                            {settings.email}
                          </a>
                        </dd>
                      </div>
                    </div>
                  )}
                  <div className="flex gap-3">
                    <Icon name="clock" className="mt-0.5 size-4.5 shrink-0 text-[#9db7ff]" />
                    <div>
                      <dt className="sr-only">{c.hours}</dt>
                      <dd className="font-medium text-white">
                        <OfficeStatus t={dict.tools} locale={locale} />
                      </dd>
                      {settings.hours && <dd className="mt-1">{settings.hours}</dd>}
                    </div>
                  </div>
                </dl>
              </div>
            </div>

            {offices.length > 0 && (
              <div className="rounded-card border border-line bg-white p-6 sm:p-7">
                <p className="text-[0.68rem] font-semibold tracking-[0.14em] text-muted uppercase">
                  {c.regionalTitle}
                </p>
                <ul className="mt-4 divide-y divide-line">
                  {offices.map((o, i) => (
                    <li key={o.id ?? i} className="py-4 first:pt-0 last:pb-0">
                      <p className={`${serif} flex flex-wrap items-center gap-2 text-lg text-ink`}>
                        {o.name}
                        {o.status === 'soon' && (
                          <span className="rounded-[5px] bg-accent-soft px-2 py-0.5 font-sans text-[0.62rem] font-semibold tracking-wide text-accent uppercase">
                            {c.soon}
                          </span>
                        )}
                        {o.status === 'international' && (
                          <span className="rounded-[5px] bg-surface px-2 py-0.5 font-sans text-[0.62rem] font-semibold tracking-wide text-muted uppercase ring-1 ring-line">
                            {c.international}
                          </span>
                        )}
                      </p>
                      {o.text && (
                        <p className="mt-1.5 text-sm leading-relaxed text-muted">{o.text}</p>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </section>
    </>
  )
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-8 flex items-center gap-4">
      <Eyebrow>{children}</Eyebrow>
      <span className="h-px flex-1 bg-line" />
    </div>
  )
}
