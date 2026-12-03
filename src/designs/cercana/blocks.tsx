// Bloques de B · Cercana (1/2): tarjetas destacadas, cifras, servicios en bento, agenda por
// departamento, herramientas, contenido, imagen + texto, "features" (sectores, misión, valores,
// vida en MSA) y línea de tiempo (método o trayectoria).
import Link from 'next/link'
import type { ReactNode } from 'react'
import { ButtonLink, CornerArrow } from '@/components/ButtonLink'
import { Highlight } from '@/components/Highlight'
import { Icon } from '@/components/Icon'
import { Photo } from '@/components/Photo'
import { RichText } from '@/components/RichText'
import { OfficeStatus } from '@/components/live/OfficeStatus'
import { deadlineItems } from '@/components/live/deadlines'
import { CountUp } from '@/components/motion/CountUp'
import { reveal } from '@/components/motion/reveal'
import { fill, href } from '@/i18n'
import { bookingLink, resolveLink, whatsappHref } from '@/lib/links'
import { getServices } from '@/lib/payload'
import type { Site } from '@/lib/site'
import { industryPhoto, photoSets, type DemoPhotoKey } from '@/lib/demo-photos'
import type { Service } from '@/payload-types'
import type { OverrideProps } from '../types'
import { CercanaCalcs } from './client'
import { copyFor } from './copy'
import { CHead, CSection, Eyebrow, InitialsAvatar, MoreLink, ServiceTile, linkCtx, pick } from './ui'

/* ───────────────────────── Destacados ───────────────────────── */

const highlightPhoto = (route?: string | null, type?: string | null, i = 0): DemoPhotoKey =>
  route === 'nosotros'
    ? 'office-view'
    : route === 'casos-de-exito'
      ? 'handshake'
      : route === 'equipo'
        ? 'team-laptop'
        : type === 'booking'
          ? 'consult-women'
          : pick(photoSets.work, i)

export function CercanaHighlights({ block, site }: OverrideProps<'highlights'>) {
  if (!block.items?.length) return null
  const ctx = linkCtx(site)
  return (
    <section className="py-10 sm:py-14">
      <div className="container-site grid gap-4 md:grid-cols-3">
        {block.items.map((item, i) => {
          const link = resolveLink(item.link, ctx)
          const accent = !!item.accent
          const quote = /^[«"“]/.test(item.title.trim())
          const chips = accent && item.text?.includes('·') ? item.text.split('·').map((s) => s.trim()).filter(Boolean) : null
          const body = (
            <>
              <div className="flex items-start justify-between gap-4">
                {item.label && <span className={accent ? 'pill-label-dark' : 'pill-label'}>{item.label}</span>}
                {link && <CornerArrow dark={accent} className="ml-auto" />}
              </div>
              <h2
                className={`mt-6 font-display leading-snug ${quote ? 'text-[1.5rem]' : 'text-[1.35rem]'} ${accent ? 'text-white' : 'text-ink'}`}
              >
                {item.title}
              </h2>
              {quote && item.text && (
                <p className="mt-4 flex items-center gap-3 text-sm text-muted">
                  <InitialsAvatar name={item.text.split(/[—–]/)[0]} className="size-9 text-xs" />
                  {item.text}
                </p>
              )}
              {accent ? (
                <div className="mt-auto pt-10">
                  {chips ? (
                    <ul className="flex flex-wrap gap-1.5">
                      {chips.map((c) => (
                        <li key={c} className="rounded-dot bg-white/12 px-3 py-1 text-xs font-medium text-white ring-1 ring-white/20">
                          {c}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    item.text && <p className="text-[0.95rem] leading-relaxed text-white/90">{item.text}</p>
                  )}
                  <OfficeStatus
                    t={site.dict.tools}
                    locale={site.locale}
                    className="mt-6 border-t border-white/15 pt-5 text-xs font-medium text-white/85"
                  />
                </div>
              ) : (
                <div className="mt-auto pt-7">
                  <div className="relative aspect-[16/9] overflow-hidden rounded-card-sm">
                    <Photo
                      media={item.image}
                      demo={highlightPhoto(item.link?.route, item.link?.type, i)}
                      size="card"
                      sizes="(min-width: 768px) 30vw, 100vw"
                      className="transition duration-700 group-hover:scale-[1.04]"
                    />
                  </div>
                </div>
              )}
            </>
          )
          const cls = `group flex min-h-[340px] flex-col gap-0 rounded-card p-6 transition duration-300 sm:p-7 [&>div:last-child]:mt-auto ${
            accent ? 'on-dark bg-accent text-white hover:bg-accent-2' : 'bg-surface hover:bg-[#edf0f6]'
          }`
          const anim = reveal('up', i, 90)
          if (!link)
            return (
              <div key={item.id ?? i} {...anim} className={cls}>
                {body}
              </div>
            )
          return link.external ? (
            <a key={item.id ?? i} {...anim} href={link.href} target="_blank" rel="noopener noreferrer" className={cls} data-track={link.kind}>
              {body}
            </a>
          ) : (
            <Link key={item.id ?? i} {...anim} href={link.href} className={cls}>
              {body}
            </Link>
          )
        })}
      </div>
    </section>
  )
}

/* ───────────────────────── Cifras ───────────────────────── */

const statsPhoto: Record<string, DemoPhotoKey> = {
  inicio: 'office-open',
  nosotros: 'hands-team',
  'casos-de-exito': 'client-tablet',
}

export function CercanaStats({ block, site, page }: OverrideProps<'stats'>) {
  if (!block.items?.length) return null
  const c = copyFor(site.locale)
  return (
    <section className="py-16 sm:py-24">
      <div className="container-site grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-16">
        <div {...reveal('zoom')} className="relative aspect-[4/3] overflow-hidden rounded-card lg:col-span-5 lg:aspect-[4/5]">
          <Photo demo={statsPhoto[page] ?? 'office-open'} sizes="(min-width: 1024px) 40vw, 100vw" className="parallax" />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/40 to-transparent" />
          <p className="absolute bottom-5 left-5 rounded-dot bg-white/90 px-4 py-2 text-xs font-semibold text-ink backdrop-blur">
            MSA · {site.dict.brand.location}
          </p>
        </div>
        <div className="lg:col-span-7">
          <div {...reveal('up')}>
            <Eyebrow>{c.inNumbers}</Eyebrow>
            <p className="display-md mt-5 max-w-lg text-ink">{c.numbersText}</p>
          </div>
          <dl className="mt-10 grid grid-cols-2 border-t border-line">
            {block.items.map((item, i) => (
              <div
                key={item.id ?? i}
                {...reveal('up', i, 90)}
                className={`flex flex-col-reverse border-b border-line py-7 sm:py-9 ${i % 2 ? 'pl-5 sm:pl-10' : 'border-r pr-5 sm:pr-10'}`}
              >
                <dt className="mt-2 text-sm leading-snug text-muted">{item.label}</dt>
                <dd className="font-display text-[2.6rem] leading-none tracking-[-0.02em] text-ink sm:text-6xl">
                  <CountUp value={item.value} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}

/* ───────────────────────── Servicios (bento) ───────────────────────── */

/** Bento de servicios: la primera grande, la cuarta ancha y una tarjeta azul para "Todos los servicios". */
export function ServicesBento({ services, site, extra }: { services: Service[]; site: Site; extra?: ReactNode }) {
  const c = copyFor(site.locale)
  const span = (i: number) => (i === 0 ? 'col-span-2 row-span-2' : i === 3 ? 'col-span-2' : '')
  return (
    <div className="grid auto-rows-[188px] grid-cols-2 gap-3 [grid-auto-flow:dense] sm:auto-rows-[220px] sm:gap-4 lg:auto-rows-[244px] lg:grid-cols-4">
      {services.map((s, i) => (
        <div key={s.id} {...reveal('zoom', i, 70)} className={`flex ${span(i)}`}>
          <ServiceTile
            service={s}
            locale={site.locale}
            index={i}
            size={i === 0 ? 'lg' : 'sm'}
            className="w-full"
            sizes={i === 0 || i === 3 ? '(min-width: 1024px) 50vw, 100vw' : '(min-width: 1024px) 25vw, 50vw'}
          />
        </div>
      ))}
      <div {...reveal('zoom', services.length, 70)} className={`flex ${services.length % 2 === 0 ? 'col-span-2 lg:col-span-1' : ''}`}>
        {extra ?? (
          <Link
            href={href(site.locale, 'servicios')}
            className="group on-dark relative flex w-full flex-col justify-between overflow-hidden rounded-card bg-accent p-5 text-white transition hover:bg-accent-2 sm:p-6"
          >
            <span
              aria-hidden
              className="pointer-events-none absolute -right-16 -bottom-16 size-56 rounded-full border border-white/15 transition duration-700 group-hover:scale-110"
            />
            <span
              aria-hidden
              className="pointer-events-none absolute -right-6 -bottom-6 size-32 rounded-full border border-white/15 transition duration-700 group-hover:scale-110"
            />
            <span className="text-xs font-medium text-white/75">{fill(c.areasCount, { n: String(site.serviceLinks.length) })}</span>
            <span className="relative flex items-end justify-between gap-3">
              <span className="font-display text-xl leading-tight sm:text-2xl">{site.dict.common.allServices}</span>
              <span className="arrow-circle size-11 bg-white text-accent transition group-hover:rotate-45">
                <Icon name="arrowUpRight" className="size-4" strokeWidth={2} />
              </span>
            </span>
          </Link>
        )}
      </div>
    </div>
  )
}

export async function CercanaServices({ block, site }: OverrideProps<'servicesGrid'>) {
  const services = await getServices(site.locale, { onlyFeatured: !!block.onlyFeatured })
  const dark = block.theme === 'dark'
  return (
    <CSection theme={block.theme}>
      <div className="container-site">
        <CHead
          eyebrow={block.eyebrow}
          title={block.title}
          intro={block.intro}
          dark={dark}
          aside={<MoreLink href={href(site.locale, 'servicios')} label={site.dict.common.allServices} dark={dark} />}
        />
        {!services.length ? (
          <p className="text-muted">{site.dict.services.empty}</p>
        ) : block.variant === 'chips' ? (
          <ul className="flex flex-wrap gap-2">
            {services.map((s, i) => (
              <li key={s.id} {...reveal('up', i, 50)}>
                <Link
                  href={href(site.locale, 'servicios', s.slug ?? '')}
                  className="group inline-flex items-center gap-2.5 rounded-dot bg-white py-1.5 pr-5 pl-1.5 text-sm font-medium text-ink ring-1 ring-line transition hover:ring-accent"
                >
                  <span className="grid size-9 place-items-center rounded-dot bg-accent-soft text-accent transition group-hover:bg-accent group-hover:text-white">
                    <Icon name={s.icon ?? 'shield'} className="size-4" />
                  </span>
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <ServicesBento services={services} site={site} />
        )}
      </div>
    </CSection>
  )
}

/* ───────────────────────── Agenda por departamento ───────────────────────── */

export function DepartmentCards({
  site,
  action = 'booking',
  all = false,
  surface = 'white',
}: {
  site: Site
  action?: 'booking' | 'whatsapp' | null
  all?: boolean
  surface?: 'white' | 'surface'
}) {
  const c = copyFor(site.locale)
  const departments = (site.settings.departments ?? []).filter((d) => all || d.showOnHome !== false)
  if (!departments.length) return null
  const n = departments.length
  const cols = n % 3 === 0 ? 'lg:grid-cols-3' : n % 4 === 0 ? 'lg:grid-cols-4' : n === 5 ? 'lg:grid-cols-5' : 'lg:grid-cols-3'
  return (
    <div className={`grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 ${cols}`}>
      {departments.map((d, i) => {
        const wa = whatsappHref(d.whatsappNumber || site.settings.whatsappNumber, fill(site.dict.whatsapp.department, { department: d.name }))
        const link = action === 'whatsapp' && wa ? { href: wa, external: true } : bookingLink(site.settings, site.locale, d.bookingUrl)
        const whats = action === 'whatsapp' && !!wa
        return (
          <a
            key={d.id ?? i}
            {...reveal('up', i, 70)}
            href={link.href}
            {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            data-track={`department-${action}`}
            className={`group flex min-h-[208px] flex-col rounded-card p-5 transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_-30px_rgba(12,26,71,0.45)] sm:p-6 ${
              surface === 'white' ? 'bg-white ring-1 ring-line hover:ring-accent/30' : 'bg-surface hover:bg-white hover:ring-1 hover:ring-line'
            } ${n % 2 === 1 && i === n - 1 ? 'col-span-2 md:col-span-1' : ''}`}
          >
            <span
              className={`grid size-12 place-items-center rounded-dot transition duration-300 ${
                whats ? 'bg-[#e9f9ef] text-[#128c4a] group-hover:bg-whatsapp group-hover:text-white' : 'bg-accent-soft text-accent group-hover:bg-accent group-hover:text-white'
              }`}
            >
              <Icon name={whats ? 'whatsapp' : (d.icon ?? 'shield')} className="size-5" />
            </span>
            <span className="mt-auto pt-8">
              <span className="block font-display text-lg leading-tight text-ink">{d.name}</span>
              {d.description && <span className="mt-1.5 block text-sm leading-relaxed text-muted">{d.description}</span>}
            </span>
            <span className="mt-5 flex items-center justify-between border-t border-line pt-4 text-xs font-semibold text-ink">
              {whats ? 'WhatsApp' : c.book}
              <span className="arrow-circle size-8 bg-surface text-ink transition group-hover:rotate-45 group-hover:bg-accent group-hover:text-white">
                <Icon name="arrowUpRight" className="size-3.5" strokeWidth={2} />
              </span>
            </span>
          </a>
        )
      })}
    </div>
  )
}

export function CercanaDepartments({ block, site }: OverrideProps<'departments'>) {
  const dark = block.theme === 'dark'
  return (
    <CSection theme={block.theme} id="agendar">
      <div className="container-site">
        <CHead
          eyebrow={block.eyebrow}
          title={block.title}
          intro={block.intro}
          dark={dark}
          aside={
            <OfficeStatus
              t={site.dict.tools}
              locale={site.locale}
              className={`rounded-dot px-4 py-2 text-xs font-medium ${dark ? 'bg-white/10 text-white' : 'bg-white text-ink ring-1 ring-line'}`}
            />
          }
        />
        <DepartmentCards site={site} action={block.action} />
      </div>
    </CSection>
  )
}

/* ───────────────────────── Herramientas ───────────────────────── */

export function DeadlinesPanel({ site, count = 5, area }: { site: Site; count?: number; area?: 'fiscal' | 'laboral' }) {
  const t = site.dict.tools
  const all = deadlineItems(site, area ? 12 : count)
  const items = (area ? all.filter((d) => d.area === area) : all).slice(0, count)
  if (!items.length) return null
  const [first, ...rest] = items
  return (
    <div className="c-deadlines flex h-full flex-col rounded-card bg-white p-5 text-ink sm:p-7">
      <div className="flex items-center justify-between gap-4">
        <p className="font-display text-xl leading-tight">{t.calendarTitle}</p>
        <span className="flex items-center gap-2 text-xs font-medium text-muted">
          <span className="soft-pulse size-2 rounded-full bg-[#22c55e]" aria-hidden />
          {site.dict.brand.location}
        </span>
      </div>
      <div {...reveal('up')} className="mt-5 flex items-center gap-4 rounded-ui bg-accent p-4 text-white sm:gap-5 sm:p-5">
        <time dateTime={first.date} className="grid size-16 shrink-0 place-items-center rounded-ui bg-white text-center text-ink sm:size-[4.5rem]">
          <span>
            <span className="block font-display text-2xl leading-none sm:text-[1.7rem]">{first.day}</span>
            <span className="mt-1 block text-[0.6rem] font-semibold tracking-wide text-accent uppercase">{first.month}</span>
          </span>
        </time>
        <div className="min-w-0 flex-1">
          <p className="text-[0.95rem] leading-snug font-semibold sm:text-base">{first.title}</p>
          <p className="mt-1 text-xs text-white/75">
            {first.areaLabel} · {first.full}
          </p>
          <div className="mt-3 h-1 overflow-hidden rounded-full bg-white/20" aria-hidden>
            <div className="h-full rounded-full bg-white" style={{ width: `${Math.max(8, Math.min(100, 100 - (first.daysLeft / 45) * 100))}%` }} />
          </div>
        </div>
        <span className="hidden shrink-0 rounded-dot bg-white/15 px-3 py-1 text-xs font-semibold sm:block">{first.left}</span>
      </div>
      <ol className="mt-2 divide-y divide-line">
        {rest.map((d, i) => (
          <li key={d.key} {...reveal('left', i, 70)} className={`items-center gap-4 py-3.5 ${i >= 3 ? 'hidden sm:flex' : 'flex'}`}>
            <time dateTime={d.date} className="grid w-12 shrink-0 place-items-center rounded-ui bg-surface py-1.5 text-center">
              <span className="font-display text-lg leading-none tabular-nums">{d.day}</span>
              <span className="mt-0.5 text-[0.6rem] font-semibold tracking-wide text-muted uppercase">{d.month}</span>
            </time>
            <span className="min-w-0 flex-1">
              <span className="block text-sm leading-snug font-semibold">{d.title}</span>
              <span className="mt-0.5 block text-xs text-muted">{d.areaLabel}</span>
            </span>
            <span className={`shrink-0 text-xs font-semibold ${d.urgent ? 'text-accent' : 'text-muted'}`}>{d.left}</span>
          </li>
        ))}
      </ol>
      <p className="mt-auto pt-3 text-xs leading-relaxed text-muted">{t.calendarNote}</p>
    </div>
  )
}

export function CercanaTools({ block, site }: OverrideProps<'tools'>) {
  const show = block.show?.length ? block.show : ['calendar', 'itbms', 'xiii']
  const calcs = show.filter((s): s is 'itbms' | 'xiii' => s === 'itbms' || s === 'xiii')
  const calendar = show.includes('calendar')
  const dark = block.theme === 'dark'
  const c = copyFor(site.locale)
  // Agenda directa con las áreas que atienden estas fechas (fiscal y laboral).
  const areas = (site.settings.departments ?? []).filter((d) => d.icon === 'tax' || d.icon === 'talent' || d.icon === 'labor')
  const help = (
    <div className={`flex flex-1 flex-col justify-center rounded-card p-6 sm:p-7 ${dark ? 'bg-white/[0.06]' : 'bg-white/70 ring-1 ring-line'}`}>
      <div className="flex items-start gap-4">
        <span className="grid size-11 shrink-0 place-items-center rounded-dot bg-accent-soft text-accent">
          <Icon name="calendar" className="size-5" />
        </span>
        <div>
          <p className={`font-display text-lg leading-tight ${dark ? 'text-white' : 'text-ink'}`}>{c.calendarHelpTitle}</p>
          <p className={`mt-1.5 text-sm leading-relaxed ${dark ? 'text-white/65' : 'text-muted'}`}>{c.calendarHelpText}</p>
        </div>
      </div>
      <div className="mt-5 flex flex-wrap gap-2 sm:pl-15">
        {(areas.length ? areas : [null]).map((d, i) => {
          const link = bookingLink(site.settings, site.locale, d?.bookingUrl)
          return (
            <a
              key={d?.id ?? i}
              href={link.href}
              {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              data-track="booking-tools"
              className={`group inline-flex h-11 items-center gap-2 rounded-dot pr-1.5 pl-4 text-sm font-semibold transition ${
                i === 0 ? 'bg-accent text-white hover:bg-accent-2' : 'bg-white text-ink ring-1 ring-line hover:ring-accent'
              }`}
            >
              {d ? d.shortName || d.name : site.dict.nav.book}
              <span className={`arrow-circle size-8 transition group-hover:rotate-45 ${i === 0 ? 'bg-white/15' : 'bg-surface'}`}>
                <Icon name="arrowUpRight" className="size-3.5" strokeWidth={2} />
              </span>
            </a>
          )
        })}
      </div>
    </div>
  )
  return (
    <CSection theme={block.theme} id="herramientas">
      <div className="container-site">
        <CHead eyebrow={block.eyebrow} title={block.title} intro={block.intro} dark={dark} />
        <div className="grid gap-4 lg:grid-cols-12">
          {calendar && (
            <div {...reveal('up')} className={calcs.length ? 'lg:col-span-7' : 'lg:col-span-12'}>
              <DeadlinesPanel site={site} count={calcs.length ? 7 : 5} />
            </div>
          )}
          <div {...reveal('up', 1)} className={`flex flex-col gap-4 ${calendar ? 'lg:col-span-5' : 'lg:col-span-12'}`}>
            {calcs.length > 0 && <CercanaCalcs t={site.dict.tools} locale={site.locale} only={calcs.length === 1 ? calcs[0] : undefined} />}
            {help}
          </div>
        </div>
      </div>
    </CSection>
  )
}

/* ───────────────────────── Contenido ───────────────────────── */

const blockCount = (body: unknown) => (body as { root?: { children?: unknown[] } } | null)?.root?.children?.length ?? 0

export function CercanaContent({ block, site, page }: OverrideProps<'content'>) {
  const dark = block.theme === 'dark'
  const long = page === 'privacidad' || blockCount(block.body) > 2
  if (long) {
    return (
      <CSection theme={block.theme}>
        <div className="container-site grid gap-10 lg:grid-cols-12 lg:gap-16">
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              {block.eyebrow && <Eyebrow dark={dark}>{block.eyebrow}</Eyebrow>}
              {block.title && (
                <h2 className={`display-md mt-5 ${dark ? 'text-white' : 'text-ink'}`}>
                  <Highlight text={block.title} dark={dark} />
                </h2>
              )}
              {site.settings.email && (
                <div className={`mt-8 rounded-card p-6 ${dark ? 'bg-white/[0.06]' : 'bg-surface'}`}>
                  <Icon name="mail" className="size-5 text-accent" />
                  <p className={`mt-4 text-sm ${dark ? 'text-white/70' : 'text-muted'}`}>{copyFor(site.locale).directContact}</p>
                  <a href={`mailto:${site.settings.email}`} className="mt-1 block font-semibold [overflow-wrap:anywhere] text-ink hover:text-accent">
                    {site.settings.email}
                  </a>
                </div>
              )}
            </div>
          </aside>
          <div className="lg:col-span-8">
            <div className={`rounded-card p-6 sm:p-10 ${dark ? 'bg-white/[0.04]' : block.theme === 'mist' ? 'bg-white' : 'bg-white ring-1 ring-line'}`}>
              <RichText data={block.body} className="c-prose" />
            </div>
          </div>
        </div>
      </CSection>
    )
  }
  return (
    <CSection theme={block.theme}>
      <div className="container-site grid gap-8 lg:grid-cols-12 lg:gap-16">
        <div {...reveal('up')} className="lg:col-span-5">
          {block.eyebrow && <Eyebrow dark={dark}>{block.eyebrow}</Eyebrow>}
          {block.title && (
            <h2 className={`display-lg mt-5 ${dark ? 'text-white' : 'text-ink'}`}>
              <Highlight text={block.title} dark={dark} />
            </h2>
          )}
        </div>
        <div {...reveal('up', 1)} className="lg:col-span-7 lg:pt-14">
          <RichText data={block.body} className="c-lead" />
        </div>
      </div>
    </CSection>
  )
}

/* ───────────────────────── Imagen + texto ───────────────────────── */

export function CercanaImageText({ block, site, page }: OverrideProps<'imageText'>) {
  const dark = block.theme === 'dark'
  const link = resolveLink(block.link, linkCtx(site))
  const imageLeft = block.imagePosition === 'left'
  const demo: DemoPhotoKey = page === 'cultura-msa' ? 'kickoff-room' : page === 'nosotros' ? 'city-towers' : 'office-open'
  const offices = page === 'nosotros' ? (site.settings.offices ?? []) : []
  const c = copyFor(site.locale)
  return (
    <CSection theme={block.theme}>
      <div className="container-site grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div className={imageLeft ? 'lg:order-2' : ''}>
          <CHead layout="stack" eyebrow={block.eyebrow} title={block.title} dark={dark} className="!mb-6" />
          <div {...reveal('up', 1)}>
            <RichText data={block.body} />
            {link && (
              <div className="mt-8">
                <ButtonLink link={link} label={link.label || site.dict.common.learnMore} variant={dark ? 'light' : 'accent'} />
              </div>
            )}
          </div>
        </div>
        <div className={`relative ${imageLeft ? 'lg:order-1' : ''} ${page === 'cultura-msa' ? 'pb-14 sm:pb-20' : offices.length ? 'pb-24 sm:pb-12' : ''}`}>
          <div {...reveal('zoom')} className="relative aspect-[5/4] overflow-hidden rounded-card">
            <Photo media={block.image} demo={demo} size="card" sizes="(min-width: 1024px) 50vw, 100vw" className="parallax" />
          </div>
          {page === 'cultura-msa' && !block.image && (
            <div
              {...reveal('up', 2)}
              className={`absolute bottom-0 aspect-[4/3] w-[46%] overflow-hidden rounded-card-sm ring-8 ${dark ? 'ring-ink' : block.theme === 'mist' ? 'ring-surface' : 'ring-white'} ${imageLeft ? 'right-6' : 'left-6'}`}
            >
              <Photo demo="team-laptop" sizes="(min-width: 1024px) 22vw, 45vw" />
            </div>
          )}
          {offices.length > 0 && (
            <div
              {...reveal('up', 2)}
              className={`absolute bottom-0 w-[min(88%,340px)] rounded-card bg-white p-5 text-ink shadow-[0_30px_60px_-30px_rgba(12,26,71,0.45)] ring-1 ring-line sm:bottom-6 ${imageLeft ? 'right-4 sm:-right-6' : 'left-4 sm:-left-6'}`}
            >
              <p className="text-[0.65rem] font-semibold tracking-[0.12em] text-muted uppercase">{c.ourOffices}</p>
              <ul className="mt-3 space-y-2.5 text-sm">
                <li className="flex items-center gap-2.5 font-semibold">
                  <span className="size-2 rounded-full bg-[#22c55e]" aria-hidden />
                  {c.mainOfficeShort}
                </li>
                {offices.map((o, i) => (
                  <li key={o.id ?? i} className="flex items-center gap-2.5">
                    <span
                      aria-hidden
                      className={`size-2 rounded-full ${o.status === 'soon' ? 'bg-[#f59e0b]' : o.status === 'international' ? 'bg-accent' : 'bg-[#22c55e]'}`}
                    />
                    <span className="font-medium">{o.name}</span>
                    {o.status === 'soon' && <span className="ml-auto text-xs text-muted">{site.dict.contact.soon}</span>}
                    {o.status === 'international' && <span className="ml-auto text-xs text-muted">{site.dict.contact.international}</span>}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </CSection>
  )
}

/* ───────────────────────── Features ───────────────────────── */

const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')

/** Sector → foto (por palabras clave en es/en/pt/it, con respaldo por posición). */
function sectorPhoto(title: string, i: number): DemoPhotoKey {
  const t = norm(title)
  if (/comerc|trade|distrib/.test(t)) return industryPhoto.comercio
  if (/constru|costru|inmobil|real estate|imobil|immobil/.test(t)) return industryPhoto.construccion
  if (/logist|transp/.test(t)) return industryPhoto.logistica
  if (/turis|touris|hotel/.test(t)) return 'team-dinner'
  if (/agro|agri/.test(t)) return 'savings-plant'
  if (/profes/.test(t)) return 'consult-laptop'
  return pick(['port', 'construction', 'cargo-ship', 'team-dinner', 'savings-plant', 'consult-laptop'], i)
}

const lifePhotos: DemoPhotoKey[] = ['workshop', 'team-event', 'team-lounge', 'whiteboard', 'meeting-table']

export function CercanaFeatures({ block, site, page }: OverrideProps<'features'>) {
  const items = block.items ?? []
  if (!items.length) return null
  const dark = block.theme === 'dark'
  const mist = block.theme === 'mist'
  const card = dark ? 'bg-white/[0.06]' : mist ? 'bg-white' : 'bg-surface'

  // Misión y visión: dos tarjetas con una foto al centro.
  if (items.length === 2) {
    return (
      <CSection theme={block.theme}>
        <div className="container-site">
          <CHead eyebrow={block.eyebrow} title={block.title} intro={block.intro} dark={dark} />
          <div className="grid gap-4 lg:grid-cols-[1fr_0.72fr_1fr]">
            {items.map((item, i) => (
              <div
                key={item.id ?? i}
                {...reveal('up', i * 2, 90)}
                className={`flex min-h-[320px] flex-col rounded-card p-7 sm:p-9 ${i === 1 ? 'on-dark bg-accent text-white lg:order-3' : card}`}
              >
                <span className={`grid size-12 place-items-center rounded-dot ${i === 1 ? 'bg-white text-accent' : 'bg-accent-soft text-accent'}`}>
                  <Icon name={item.icon ?? 'shield'} className="size-5" />
                </span>
                <h3 className={`mt-8 text-xs font-semibold tracking-[0.14em] uppercase ${i === 1 ? 'text-white/70' : 'text-muted'}`}>{item.title}</h3>
                {item.text && (
                  <p className={`mt-3 font-display text-[1.3rem] leading-snug sm:text-[1.45rem] ${i === 1 ? 'text-white' : 'text-ink'}`}>{item.text}</p>
                )}
              </div>
            ))}
            <div {...reveal('zoom', 1)} className="relative hidden overflow-hidden rounded-card lg:order-2 lg:block">
              <Photo demo="consult-women" sizes="25vw" className="parallax" />
            </div>
          </div>
        </div>
      </CSection>
    )
  }

  // Valores: lista numerada serena junto a una foto.
  if (items.every((it) => !it.text)) {
    const c = copyFor(site.locale)
    return (
      <CSection theme={block.theme}>
        <div className="container-site grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <CHead layout="stack" eyebrow={block.eyebrow} title={block.title} intro={block.intro ?? c.valuesNote} dark={dark} />
            <div {...reveal('zoom')} className="relative hidden aspect-[4/3] overflow-hidden rounded-card lg:block">
              <Photo demo="team-friends" sizes="40vw" className="parallax" />
            </div>
          </div>
          <ol className="lg:col-span-7">
            {items.map((item, i) => (
              <li
                key={item.id ?? i}
                {...reveal('up', i, 60)}
                className={`group flex items-center gap-5 border-b py-5 first:pt-0 sm:gap-6 sm:py-6 ${dark ? 'border-white/10' : 'border-line'}`}
              >
                <span className="w-8 text-sm font-semibold text-accent tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                <span className={`font-display text-xl leading-tight sm:text-2xl ${dark ? 'text-white' : 'text-ink'}`}>{item.title}</span>
                <span
                  className={`ml-auto grid size-11 shrink-0 place-items-center rounded-dot transition duration-300 group-hover:bg-accent group-hover:text-white ${dark ? 'bg-white/10 text-white' : mist ? 'bg-white text-accent' : 'bg-surface text-accent'}`}
                >
                  <Icon name={item.icon ?? 'shield'} className="size-5" />
                </span>
              </li>
            ))}
          </ol>
        </div>
      </CSection>
    )
  }

  // Sectores: tarjetas con foto por industria.
  if (page === 'inicio' || page === 'casos-de-exito' || items.length === 6) {
    return (
      <CSection theme={block.theme}>
        <div className="container-site">
          <CHead eyebrow={block.eyebrow} title={block.title} intro={block.intro} dark={dark} />
          <ul className="-mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:px-0 lg:grid-cols-3 [&::-webkit-scrollbar]:hidden">
            {items.map((item, i) => (
              <li key={item.id ?? i} {...reveal('up', i, 70)} className="min-w-[80%] snap-start sm:min-w-0">
                <article className="group relative isolate flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-card bg-ink p-5 text-white sm:aspect-[5/4] sm:p-6">
                  <Photo demo={sectorPhoto(item.title, i)} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 80vw" className="-z-10 transition duration-700 group-hover:scale-[1.05]" />
                  <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/90 via-ink/40 to-ink/0" />
                  <span className="absolute top-5 left-5 grid size-10 place-items-center rounded-dot bg-white/90 text-accent backdrop-blur sm:top-6 sm:left-6">
                    <Icon name={item.icon ?? 'shield'} className="size-[1.1rem]" />
                  </span>
                  <h3 className="font-display text-xl leading-tight">{item.title}</h3>
                  {item.text && <p className="mt-2 text-sm leading-relaxed text-white/75">{item.text}</p>}
                </article>
              </li>
            ))}
          </ul>
        </div>
      </CSection>
    )
  }

  // Vida en MSA (y otros): tarjetas con foto pequeña, en retícula 3 + 2.
  return (
    <CSection theme={block.theme}>
      <div className="container-site">
        <CHead eyebrow={block.eyebrow} title={block.title} intro={block.intro} dark={dark} />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {items.map((item, i) => {
            const wide = items.length === 5 && i >= 3
            return (
              <article
                key={item.id ?? i}
                {...reveal('up', i, 70)}
                className={`group flex flex-col overflow-hidden rounded-card p-3 lg:col-span-2 ${wide ? 'lg:!col-span-3 lg:flex-row' : ''} ${card}`}
              >
                <div className={`relative overflow-hidden rounded-card-sm ${wide ? 'aspect-[16/10] lg:aspect-auto lg:w-[44%] lg:shrink-0' : 'aspect-[16/10]'}`}>
                  <Photo demo={pick(lifePhotos, i)} sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw" className="transition duration-700 group-hover:scale-[1.04]" />
                </div>
                <div className="flex flex-1 flex-col p-4 sm:p-5">
                  <span className={`grid size-10 place-items-center rounded-dot ${dark ? 'bg-white/10 text-white' : 'bg-accent-soft text-accent'}`}>
                    <Icon name={item.icon ?? 'shield'} className="size-[1.1rem]" />
                  </span>
                  <h3 className={`mt-5 font-display text-xl leading-tight ${dark ? 'text-white' : 'text-ink'}`}>{item.title}</h3>
                  {item.text && <p className={`mt-2 text-[0.95rem] leading-relaxed ${dark ? 'text-white/70' : 'text-muted'}`}>{item.text}</p>}
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </CSection>
  )
}

/* ───────────────────────── Línea de tiempo ───────────────────────── */

const journeyPhotos: DemoPhotoKey[] = ['hero-boardroom', 'whiteboard', 'hero-consult', 'city-night', 'building-glass', 'conference']

export function CercanaTimeline({ block, site }: OverrideProps<'timeline'>) {
  const items = block.items ?? []
  if (!items.length) return null
  const dark = block.theme === 'dark'
  const steps = items.every((it) => /^\d{1,2}$/.test((it.year ?? '').trim()))
  const c = copyFor(site.locale)

  if (steps) {
    // "Cómo trabajamos": tarjetas suaves con número de paso y una línea de progreso que las une.
    return (
      <CSection theme={block.theme}>
        <div className="container-site">
          <CHead eyebrow={block.eyebrow} title={block.title} dark={dark} layout="center" />
          <div {...reveal('fade')} className="relative">
            <div aria-hidden className={`absolute top-6 right-[12.5%] left-[12.5%] hidden h-px lg:block ${dark ? 'bg-white/15' : 'bg-line'}`}>
              <div className="grow-x h-full bg-accent" />
            </div>
            <ol className="relative grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {items.map((item, i) => (
                <li key={item.id ?? i} className="relative flex flex-col lg:items-center" style={{ '--i': i } as React.CSSProperties}>
                  <span
                    className={`relative z-10 hidden size-12 place-items-center rounded-dot font-display text-base lg:grid ${
                      i === 0 ? 'bg-accent text-white' : dark ? 'bg-ink-2 text-white ring-1 ring-white/20' : 'bg-white text-accent ring-1 ring-line'
                    }`}
                  >
                    {item.year}
                  </span>
                  <div
                    {...reveal('up', i, 110)}
                    className={`flex h-full w-full flex-col rounded-card p-6 sm:p-7 lg:mt-6 ${dark ? 'bg-white/[0.06]' : block.theme === 'mist' ? 'bg-white' : 'bg-surface'}`}
                  >
                    <span className={`text-[0.7rem] font-semibold tracking-[0.12em] uppercase ${dark ? 'text-white/60' : 'text-muted'}`}>
                      {c.step} <span className="text-accent">{item.year}</span>
                    </span>
                    <h3 className={`mt-6 font-display text-2xl leading-tight ${dark ? 'text-white' : 'text-ink'}`}>{item.title}</h3>
                    {item.text && <p className={`mt-3 text-[0.95rem] leading-relaxed ${dark ? 'text-white/70' : 'text-muted'}`}>{item.text}</p>}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </CSection>
    )
  }

  // "Trayectoria": línea vertical elegante, con foto en cada hito (alterna lados en escritorio).
  return (
    <CSection theme={block.theme}>
      <div className="container-site">
        <CHead eyebrow={block.eyebrow} title={block.title} dark={dark} layout="center" />
        <ol className="relative mx-auto max-w-5xl">
          <span aria-hidden className={`absolute top-2 bottom-2 left-[1.15rem] w-px lg:left-1/2 ${dark ? 'bg-white/15' : 'bg-line'}`} />
          {items.map((item, i) => {
            const right = i % 2 === 1
            const last = i === items.length - 1
            return (
              <li key={item.id ?? i} className="relative grid gap-5 pb-12 pl-12 last:pb-0 lg:grid-cols-2 lg:gap-16 lg:pl-0">
                <span
                  aria-hidden
                  className={`absolute top-1 left-[1.15rem] grid size-5 -translate-x-1/2 place-items-center rounded-full lg:left-1/2 ${
                    last ? 'bg-white ring-2 ring-accent' : 'bg-accent ring-4 ring-accent-soft'
                  }`}
                />
                <div {...reveal(right ? 'left' : 'right', 0)} className={`${right ? 'lg:order-2' : 'lg:text-right'}`}>
                  <span className={`inline-flex rounded-dot px-3 py-1 text-[0.7rem] font-semibold tracking-[0.12em] uppercase ${last ? 'bg-white text-accent ring-1 ring-accent/30' : 'bg-accent-soft text-accent'}`}>
                    {item.year}
                  </span>
                  <h3 className={`mt-4 font-display text-2xl leading-tight ${dark ? 'text-white' : 'text-ink'}`}>{item.title}</h3>
                  {item.text && <p className={`mt-2 leading-relaxed ${dark ? 'text-white/70' : 'text-muted'} lg:ml-auto lg:max-w-md ${right ? 'lg:ml-0' : ''}`}>{item.text}</p>}
                </div>
                <div {...reveal('zoom', 1)} className={`relative aspect-[16/9] overflow-hidden rounded-card-sm ${right ? 'lg:order-1' : ''}`}>
                  <Photo demo={journeyPhotos[i % journeyPhotos.length]} sizes="(min-width: 1024px) 40vw, 100vw" className={last ? 'grayscale-[35%]' : ''} />
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </CSection>
  )
}

