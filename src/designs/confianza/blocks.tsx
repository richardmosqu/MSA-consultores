// Propuesta C · Confianza — bloques de "producto": soluciones por etapa, cifras, servicios,
// departamentos, centro de cumplimiento, equipo, testimonios, actualidad fiscal, preguntas y cierre.
// Los bloques editoriales (contenido, imagen y texto, características, línea de tiempo, galería)
// están en ./editorial.tsx; las portadas en ./hero.tsx.
import Link from 'next/link'
import { ButtonLink } from '@/components/ButtonLink'
import { Highlight } from '@/components/Highlight'
import { Icon } from '@/components/Icon'
import { hasMedia } from '@/components/Media'
import { Photo, hasPhoto } from '@/components/Photo'
import { deadlineItems } from '@/components/live/deadlines'
import { OfficeStatus } from '@/components/live/OfficeStatus'
import { CountUp } from '@/components/motion/CountUp'
import { reveal } from '@/components/motion/reveal'
import { fill, href, type Dictionary } from '@/i18n'
import { bookingLink, resolveLink, whatsappHref } from '@/lib/links'
import { getPosts, getServices, getTeam, getTestimonials } from '@/lib/payload'
import { photoForPerson, photoForPost } from '@/lib/demo-photos'
import type { Site } from '@/lib/site'
import type { Post, Team } from '@/payload-types'
import { getNeeds } from '../needs'
import { needsData, type OverrideProps } from '../shared'
import { CalcPanel, StageExplorer } from './client'
import { copy } from './copy'
import {
  DateTile,
  SectionHead,
  StatusChip,
  TextLink,
  band,
  deadlineState,
  departmentBy,
  fmt,
  formatDate,
  hasLargeHero,
  initials,
  linkCtx,
  serif,
} from './ui'

// ─── Soluciones por etapa ──────────────────────────────────────────────────────────────────────
export function ConfianzaHighlights(props: OverrideProps<'highlights'>) {
  const { site } = props
  const t = copy(site.locale)
  const { services, booking } = needsData(site)
  return (
    <section className={`${band(props).className} py-16 sm:py-24`}>
      <div className="container-site">
        <SectionHead eyebrow={t.stagesLabel} title={t.stagesTitle} intro={t.stagesIntro} />
        <div {...reveal('up')}>
          <StageExplorer
            needs={getNeeds(site.locale, site.settings.departments)}
            services={services}
            booking={booking}
            labels={{ stage: t.stage, recommended: t.recommended, bookWith: t.bookWith }}
          />
        </div>
      </div>
    </section>
  )
}

// ─── Cifras ────────────────────────────────────────────────────────────────────────────────────
export function ConfianzaStats(props: OverrideProps<'stats'>) {
  const { block, blocks } = props
  // En la portada grande las cifras ya se muestran en la banda de confianza.
  if (hasLargeHero(blocks) || !block.items?.length) return null
  return (
    <section className={band(props).className}>
      <div className="container-site py-12 sm:py-16">
        <dl className="grid grid-cols-2 gap-y-10 lg:grid-cols-4">
          {block.items.map((s, i) => (
            <div
              key={s.id ?? i}
              {...reveal('up', i, 80)}
              className="flex flex-col border-line pr-4 sm:pr-8 lg:border-l lg:pl-8 lg:first:border-l-0 lg:first:pl-0"
            >
              <dd className={`${serif} text-[2.5rem] leading-none text-ink sm:text-[3.25rem]`}>
                <CountUp value={s.value} />
              </dd>
              <span
                className="grow-x mt-5 block h-[2px] w-10 bg-accent"
                style={{ '--i': i } as React.CSSProperties}
                aria-hidden
              />
              <dt className="mt-3 text-sm leading-snug text-muted">{s.label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

// ─── Servicios ─────────────────────────────────────────────────────────────────────────────────
export async function ConfianzaServices(props: OverrideProps<'servicesGrid'>) {
  const { block, site } = props
  const t = copy(site.locale)
  const services = await getServices(site.locale, { onlyFeatured: !!block.onlyFeatured })
  const b = band(props)
  return (
    <section className={`${b.className} py-16 sm:py-24`}>
      <div className="container-site">
        <SectionHead
          eyebrow={block.eyebrow}
          title={block.title}
          intro={block.intro}
          dark={b.dark}
        />
        {block.variant === 'chips' ? (
          <ul className="flex flex-wrap gap-2">
            {services.map((s) => (
              <li key={s.id}>
                <Link
                  href={href(site.locale, 'servicios', s.slug ?? '')}
                  className="inline-flex items-center gap-2 rounded-ui border border-line bg-white py-2 pr-4 pl-2 text-sm font-medium text-ink transition hover:border-accent hover:text-accent"
                >
                  <span className="grid size-8 place-items-center rounded-[6px] bg-accent-soft text-accent">
                    <Icon name={s.icon ?? 'shield'} className="size-4" />
                  </span>
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <div
            className="grid overflow-hidden rounded-card border border-line bg-line sm:grid-cols-2 lg:grid-cols-4"
            style={{ gap: 1 }}
          >
            {services.map((s, i) => (
              <Link
                key={s.id}
                href={href(site.locale, 'servicios', s.slug ?? '')}
                {...reveal('fade', i, 60)}
                className="group relative flex flex-col bg-white p-6 transition-colors duration-300 hover:bg-ink sm:min-h-[280px] sm:p-7"
              >
                <span
                  className="absolute top-0 left-0 h-[3px] w-0 bg-accent transition-all duration-500 group-hover:w-full"
                  aria-hidden
                />
                <div className="flex items-start justify-between">
                  <span className="grid size-11 place-items-center rounded-ui bg-accent-soft text-accent transition group-hover:bg-white/10 group-hover:text-[#9db7ff]">
                    <Icon name={s.icon ?? 'shield'} className="size-5" />
                  </span>
                  <span className="text-xs font-semibold text-muted tabular-nums group-hover:text-white/50">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3
                  className={`${serif} mt-6 text-[1.35rem] leading-snug text-ink group-hover:text-white sm:mt-8`}
                >
                  {s.title}
                </h3>
                {s.summary && (
                  <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted group-hover:text-white/70">
                    {s.summary}
                  </p>
                )}
                <span className="mt-6 flex items-center justify-between gap-3 border-t border-line pt-4 text-xs group-hover:border-white/15 sm:mt-auto">
                  <span className="text-muted tabular-nums group-hover:text-white/60">
                    {s.features?.length ? fmt(t.serviceLines, { n: s.features.length }) : ''}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-semibold text-accent group-hover:text-[#9db7ff]">
                    {t.viewService}{' '}
                    <Icon name="arrow" className="size-3.5 transition group-hover:translate-x-1" />
                  </span>
                </span>
              </Link>
            ))}
            <Link
              href={href(site.locale, 'servicios')}
              className="group on-dark grid-lines relative flex min-h-[180px] flex-col justify-between gap-8 bg-accent p-6 text-white sm:min-h-[280px] sm:p-7"
            >
              <span>
                <span className="text-xs font-semibold tracking-[0.14em] text-white/70 uppercase">
                  {t.serviceIndex}
                </span>
                <span className={`${serif} mt-3 block text-2xl leading-snug`}>
                  {site.dict.common.allServices}
                </span>
              </span>
              <span className="flex items-center justify-between">
                <span className="text-sm text-white/75 tabular-nums">
                  {services.length} · {t.areas}
                </span>
                <span className="grid size-11 place-items-center rounded-full bg-white text-accent transition group-hover:translate-x-1">
                  <Icon name="arrow" className="size-5" />
                </span>
              </span>
            </Link>
          </div>
        )}
      </div>
    </section>
  )
}

// ─── Departamentos (agenda por área) ───────────────────────────────────────────────────────────
/** Filas de departamentos con "Agendar" y WhatsApp propio de cada área. */
export function DepartmentRows({
  site,
  all = false,
  whatsappFirst = false,
  dark = true,
}: {
  site: Site
  all?: boolean
  whatsappFirst?: boolean
  dark?: boolean
}) {
  const t = copy(site.locale)
  const departments = (site.settings.departments ?? []).filter((d) => all || d.showOnHome !== false)
  if (!departments.length) return null
  return (
    <ul
      className={`overflow-hidden rounded-card border ${dark ? 'divide-y divide-white/10 border-white/10 bg-white/[0.03]' : 'divide-y divide-line border-line bg-white'}`}
    >
      {departments.map((d, i) => {
        const book = bookingLink(site.settings, site.locale, d.bookingUrl)
        const wa = whatsappHref(
          d.whatsappNumber || site.settings.whatsappNumber,
          fill(site.dict.whatsapp.department, { department: d.name }),
        )
        const bookProps = book.external ? { target: '_blank', rel: 'noopener noreferrer' } : {}
        return (
          <li
            key={d.id ?? i}
            {...reveal('fade', i, 60)}
            className="flex flex-wrap items-center gap-x-4 gap-y-3 px-4 py-4 sm:flex-nowrap sm:px-5"
          >
            <span
              className={`grid size-10 shrink-0 place-items-center rounded-ui ${dark ? 'bg-white/10 text-[#9db7ff]' : 'bg-accent-soft text-accent'}`}
            >
              <Icon name={d.icon ?? 'shield'} className="size-5" />
            </span>
            <span className="min-w-0 flex-1">
              <span className={`block font-semibold ${dark ? 'text-white' : 'text-ink'}`}>
                {d.name}
              </span>
              {d.description && (
                <span className={`block text-sm ${dark ? 'text-white/60' : 'text-muted'}`}>
                  {d.description}
                </span>
              )}
              {d.email && (
                <a
                  href={`mailto:${d.email}`}
                  className={`block text-sm [overflow-wrap:anywhere] ${dark ? 'text-white/60 hover:text-white' : 'text-muted hover:text-accent'}`}
                >
                  {d.email}
                </a>
              )}
            </span>
            <span className="flex w-full items-center gap-2 sm:w-auto">
              {wa && (
                <a
                  href={wa}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-track="department-whatsapp"
                  aria-label={`WhatsApp · ${d.name}`}
                  className={`inline-flex h-10 items-center justify-center gap-2 rounded-ui px-3 text-sm font-semibold transition ${
                    whatsappFirst
                      ? `flex-1 sm:flex-none sm:px-4 ${dark ? 'bg-white text-ink hover:bg-surface' : 'bg-ink text-white hover:bg-ink-2'} [&>svg]:text-whatsapp`
                      : dark
                        ? 'border border-white/15 text-white hover:bg-white/10'
                        : 'border border-line text-ink hover:border-ink'
                  }`}
                >
                  <Icon name="whatsapp" className="size-4" />
                  {whatsappFirst && <span>WhatsApp</span>}
                </a>
              )}
              <a
                href={book.href}
                {...bookProps}
                data-track="department-booking"
                className={`inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-ui px-4 text-sm font-semibold transition sm:flex-none ${
                  whatsappFirst
                    ? dark
                      ? 'border border-white/15 text-white hover:bg-white/10'
                      : 'border border-line text-ink hover:border-ink'
                    : 'bg-accent text-white hover:bg-accent-2'
                }`}
              >
                {t.book}
                <Icon name="arrow" className="size-4" />
              </a>
            </span>
          </li>
        )
      })}
    </ul>
  )
}

/** Horario, estado de la oficina y teléfonos (pie de columnas en bandas oscuras y en contacto). */
export function OfficeFacts({ site, dark = true }: { site: Site; dark?: boolean }) {
  const t = copy(site.locale)
  const s = site.settings
  const muted = dark ? 'text-white/60' : 'text-muted'
  return (
    <dl className={`space-y-4 text-sm ${dark ? 'text-white/80' : 'text-ink'}`}>
      <div>
        <dt className={`text-[0.68rem] font-semibold tracking-[0.12em] uppercase ${muted}`}>
          {t.hours}
        </dt>
        <dd className="mt-1.5">
          <OfficeStatus t={site.dict.tools} locale={site.locale} className="font-medium" />
        </dd>
        {s.hours && <dd className={`mt-1 ${muted}`}>{s.hours}</dd>}
      </div>
      {s.phones && s.phones.length > 0 && (
        <div>
          <dt className={`text-[0.68rem] font-semibold tracking-[0.12em] uppercase ${muted}`}>
            {site.dict.contact.phone}
          </dt>
          {s.phones.map((p) => (
            <dd key={p.id ?? p.number} className="mt-1.5 tabular-nums">
              <a
                href={`tel:${p.number.replace(/[^\d+]/g, '')}`}
                className={dark ? 'hover:text-white' : 'hover:text-accent'}
              >
                {p.number}
              </a>
            </dd>
          ))}
        </div>
      )}
    </dl>
  )
}

export function ConfianzaDepartments(props: OverrideProps<'departments'>) {
  const { block, site } = props
  return (
    <section id="agendar" className={`${band(props).className} relative overflow-hidden`}>
      <div className="container-site grid gap-12 py-16 sm:py-24 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
        <div {...reveal('up')} className="flex flex-col">
          {block.eyebrow && <p className="pill-label-dark mb-5">{block.eyebrow}</p>}
          <h2 className={`${serif} text-[2rem] leading-[1.1] sm:text-[2.6rem]`}>
            <Highlight text={block.title} dark />
          </h2>
          {block.intro && (
            <p className="mt-5 max-w-md text-base leading-relaxed text-white/70 sm:text-lg">
              {block.intro}
            </p>
          )}
          <div className="mt-10 border-t border-white/10 pt-8 lg:mt-auto">
            <OfficeFacts site={site} />
          </div>
        </div>
        <DepartmentRows site={site} whatsappFirst={block.action === 'whatsapp'} />
      </div>
    </section>
  )
}

// ─── Centro de cumplimiento (herramientas) ─────────────────────────────────────────────────────
export function DeadlineTable({
  site,
  count = 6,
  area,
}: {
  site: Site
  count?: number
  area?: 'fiscal' | 'laboral'
}) {
  const t = copy(site.locale)
  const items = deadlineItems(site, area ? 18 : count)
    .filter((d) => !area || d.area === area)
    .slice(0, count)
  const label = { urgent: t.urgent, soon: t.soon, scheduled: t.scheduled }
  const th =
    'px-3 py-3 text-left text-[0.66rem] font-semibold tracking-[0.12em] text-muted uppercase first:pl-0 last:pr-0'
  return (
    <table className="w-full border-collapse text-sm">
      <caption className="sr-only">{site.dict.tools.calendarTitle}</caption>
      <thead className="border-b border-line">
        <tr>
          <th scope="col" className={th}>
            {t.colDate}
          </th>
          <th scope="col" className={th}>
            {t.colItem}
          </th>
          <th scope="col" className={`${th} hidden md:table-cell`}>
            {t.colStatus}
          </th>
          <th scope="col" className={`${th} text-right`}>
            {t.colDue}
          </th>
        </tr>
      </thead>
      <tbody className="divide-y divide-line">
        {items.map((d, i) => {
          const state = deadlineState(d)
          const pct = Math.max(6, Math.min(100, 100 - (d.daysLeft / 90) * 100))
          return (
            <tr key={d.key} {...reveal('fade', i, 60)}>
              <td className="py-3.5 pr-3 align-middle">
                <DateTile d={d} size="sm" />
              </td>
              <td className="px-3 py-3.5 align-middle">
                <span className="block leading-snug font-semibold text-ink">{d.title}</span>
                <span className="mt-1 flex items-center gap-2 text-xs text-muted">
                  {d.areaLabel}
                  <span className="md:hidden">
                    <StatusChip state={state}>{label[state]}</StatusChip>
                  </span>
                </span>
              </td>
              <td className="hidden px-3 py-3.5 align-middle md:table-cell">
                <StatusChip state={state}>{label[state]}</StatusChip>
              </td>
              <td className="py-3.5 pl-3 text-right align-middle">
                <span
                  className={`block text-xs font-semibold whitespace-nowrap tabular-nums ${state === 'urgent' ? 'text-amber-700' : 'text-ink'}`}
                >
                  {d.left}
                </span>
                <span
                  className="mt-1.5 ml-auto block h-1 w-16 overflow-hidden rounded-full bg-line sm:w-20"
                  aria-hidden
                >
                  <span
                    className={`grow-x block h-full rounded-full ${state === 'urgent' ? 'bg-amber-500' : 'bg-accent'}`}
                    style={{ width: `${pct}%`, '--i': i } as React.CSSProperties}
                  />
                </span>
              </td>
            </tr>
          )
        })}
      </tbody>
    </table>
  )
}

export function ConfianzaTools(props: OverrideProps<'tools'>) {
  const { block, site } = props
  const t = copy(site.locale)
  const show: ('calendar' | 'itbms' | 'xiii')[] = block.show?.length
    ? block.show
    : ['calendar', 'itbms', 'xiii']
  const calcs = show.filter((s): s is 'itbms' | 'xiii' => s === 'itbms' || s === 'xiii')
  const calendar = show.includes('calendar')
  const all = deadlineItems(site, 12)
  const within30 = all.filter((d) => d.daysLeft <= 30).length
  const today = new Intl.DateTimeFormat(site.locale, {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'America/Panama',
  }).format(new Date())
  const helpers = [departmentBy(site, 'tax'), departmentBy(site, 'talent')].filter(
    (d): d is NonNullable<typeof d> => !!d,
  )
  const b = band(props)

  return (
    <section id="herramientas" className={`${b.className} py-16 sm:py-24`}>
      <div className="container-site">
        <SectionHead eyebrow={block.eyebrow} title={block.title} intro={block.intro} />
        <div
          {...reveal('up')}
          className="overflow-hidden rounded-card border border-line bg-white shadow-[0_40px_80px_-50px_rgba(11,31,63,0.45)]"
        >
          {/* Barra superior del panel */}
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-b border-line bg-surface/70 px-5 py-4 sm:px-7">
            <div className="flex items-center gap-3">
              <span className="grid size-9 place-items-center rounded-ui bg-ink text-white">
                <Icon name="compliance" className="size-4.5" />
              </span>
              <div>
                <p className={`${serif} text-lg leading-tight text-ink`}>{t.center}</p>
                <p className="text-xs text-muted">
                  {t.today} · <span className="tabular-nums">{today}</span>
                </p>
              </div>
            </div>
            <OfficeStatus
              t={site.dict.tools}
              locale={site.locale}
              className="text-xs font-medium text-ink"
            />
          </div>

          {calendar && all.length > 0 && (
            <dl className="grid grid-cols-2 divide-x divide-line border-b border-line sm:grid-cols-3">
              <div className="px-5 py-4 sm:px-7">
                <dt className="text-[0.68rem] font-semibold tracking-[0.1em] text-muted uppercase">
                  {t.within30}
                </dt>
                <dd className={`${serif} mt-1 text-2xl text-ink tabular-nums`}>{within30}</dd>
              </div>
              <div className="px-5 py-4 sm:px-7">
                <dt className="text-[0.68rem] font-semibold tracking-[0.1em] text-muted uppercase">
                  {t.nextDeadline}
                </dt>
                <dd className={`${serif} mt-1 text-2xl text-ink`}>{all[0].full}</dd>
              </div>
              <div className="col-span-2 border-t border-line px-5 py-4 sm:col-span-1 sm:border-t-0 sm:px-7">
                <dt className="text-[0.68rem] font-semibold tracking-[0.1em] text-muted uppercase">
                  {t.colItem}
                </dt>
                <dd className="mt-1.5 text-sm leading-snug font-semibold text-ink">
                  {all[0].title}
                </dd>
              </div>
            </dl>
          )}

          <div className={`grid ${calendar && calcs.length ? 'lg:grid-cols-[1.35fr_1fr]' : ''}`}>
            {calendar && (
              <div className="min-w-0 px-5 py-6 sm:px-7 sm:py-7">
                <p className="mb-2 text-[0.68rem] font-semibold tracking-[0.14em] text-muted uppercase">
                  {site.dict.tools.calendarTitle}
                </p>
                <DeadlineTable site={site} count={6} />
              </div>
            )}
            {calcs.length > 0 && (
              <div
                className={`min-w-0 px-5 py-6 sm:px-7 sm:py-7 ${calendar ? 'border-t border-line bg-surface/40 lg:border-t-0 lg:border-l' : ''}`}
              >
                <CalcPanel
                  t={site.dict.tools}
                  locale={site.locale}
                  show={calcs}
                  title={t.calculators}
                />
              </div>
            )}
          </div>

          <div className="flex flex-col gap-4 border-t border-line px-5 py-5 sm:px-7 lg:flex-row lg:items-center lg:justify-between">
            <p className="max-w-xl text-xs leading-relaxed text-muted">
              {site.dict.tools.calendarNote}
            </p>
            {helpers.length > 0 && (
              <div className="flex flex-wrap items-center gap-2">
                <span className="mr-1 text-sm font-semibold text-ink">{t.needHelp}</span>
                {helpers.map((d) => {
                  const l = bookingLink(site.settings, site.locale, d.bookingUrl)
                  return (
                    <a
                      key={d.name}
                      href={l.href}
                      {...(l.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      data-track="booking-tools"
                      className="inline-flex h-9 items-center gap-2 rounded-ui border border-line px-3 text-xs font-semibold text-ink transition hover:border-accent hover:text-accent"
                    >
                      <Icon name={d.icon ?? 'shield'} className="size-4 text-accent" />
                      {d.shortName || d.name}
                    </a>
                  )
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── Equipo ────────────────────────────────────────────────────────────────────────────────────
export function AdvisorCard({
  person,
  site,
  index = 0,
}: {
  person: Team
  site: Site
  index?: number
}) {
  const t = copy(site.locale)
  const { dict } = site
  const group = person.group && typeof person.group === 'object' ? person.group.name : null
  const demo = photoForPerson(person.name)
  const book = bookingLink(site.settings, site.locale, person.bookingUrl)
  const wa = whatsappHref(
    site.settings.whatsappNumber,
    fill(dict.whatsapp.team, { name: person.name }),
  )
  const languages = (person.languages ?? []).map((l) => l.toUpperCase()).join(' · ')
  return (
    <article
      {...reveal('up', index, 70)}
      className="group flex w-full flex-col overflow-hidden rounded-card border border-line bg-white"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-surface">
        {hasPhoto(person.photo, demo) ? (
          <Photo
            media={person.photo}
            demo={demo}
            alt={person.name}
            size="portrait"
            sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 100vw"
            className="transition duration-700 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="grid-lines-light absolute inset-0 grid place-items-center">
            <span
              className={`${serif} grid size-24 place-items-center rounded-full bg-white text-3xl text-accent ring-1 ring-line`}
            >
              {initials(person.name)}
            </span>
          </div>
        )}
        {person.linkedin && (
          <a
            href={person.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${dict.common.linkedin} · ${person.name}`}
            className="absolute top-3 right-3 grid size-9 place-items-center rounded-ui bg-white text-ink shadow-sm hover:text-accent"
          >
            <Icon name="linkedin" className="size-4" />
          </a>
        )}
      </div>
      <div className="flex flex-1 flex-col p-3.5 sm:p-5">
        <h3 className={`${serif} text-base leading-tight text-ink sm:text-lg`}>{person.name}</h3>
        <p className="mt-1 text-xs text-muted sm:text-sm">{person.role}</p>
        {person.bio && <p className="mt-3 text-sm leading-relaxed text-muted">{person.bio}</p>}
        {person.specialties && person.specialties.length > 0 && (
          <ul className="mt-3 flex flex-wrap gap-1.5">
            {person.specialties.map((s, i) => (
              <li
                key={s.id ?? i}
                className="rounded-[6px] bg-surface px-2 py-0.5 text-[0.7rem] text-ink/80"
              >
                {s.text}
              </li>
            ))}
          </ul>
        )}
        <dl className="mt-4 hidden grid-cols-2 gap-3 border-t border-line pt-3 text-xs sm:grid">
          <div>
            <dt className="text-muted">{t.area}</dt>
            <dd className="mt-0.5 font-semibold text-ink">{group ?? '—'}</dd>
          </div>
          {languages && (
            <div>
              <dt className="text-muted">{dict.common.languages}</dt>
              <dd className="mt-0.5 font-semibold text-ink tabular-nums">{languages}</dd>
            </div>
          )}
        </dl>
        <div className="mt-auto flex items-center gap-2 pt-4 sm:pt-5">
          <a
            href={book.href}
            {...(book.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            data-track="booking-team"
            className="inline-flex h-9 flex-1 items-center justify-center gap-2 rounded-ui border border-line text-xs font-semibold text-ink transition hover:border-accent hover:text-accent"
          >
            <Icon name="calendar" className="size-4" />
            {t.book}
          </a>
          {wa && (
            <a
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              data-track="whatsapp-team"
              aria-label={`WhatsApp · ${person.name}`}
              className="grid size-9 place-items-center rounded-ui border border-line text-ink transition hover:border-whatsapp hover:bg-whatsapp"
            >
              <Icon name="whatsapp" className="size-4" />
            </a>
          )}
        </div>
      </div>
    </article>
  )
}

export async function ConfianzaTeam(props: OverrideProps<'teamGrid'>) {
  const { block, site } = props
  const t = copy(site.locale)
  const team = await getTeam(site.locale, block.limit ?? 4)
  return (
    <section className={`${band(props).className} py-16 sm:py-24`}>
      <div className="container-site">
        <SectionHead
          eyebrow={block.eyebrow}
          title={block.title}
          intro={block.intro}
          aside={
            <TextLink href={href(site.locale, 'equipo')} className={block.intro ? 'mt-5' : ''}>
              {t.meetTeam}
            </TextLink>
          }
        />
        {team.length ? (
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {team.map((p, i) => (
              <AdvisorCard key={p.id} person={p} site={site} index={i} />
            ))}
          </div>
        ) : (
          <p className="text-muted">{site.dict.team.empty}</p>
        )}
      </div>
    </section>
  )
}

// ─── Testimonios ───────────────────────────────────────────────────────────────────────────────
export async function ConfianzaTestimonials(props: OverrideProps<'testimonials'>) {
  const { block, site } = props
  const chosen = (block.items ?? []).filter((t) => typeof t === 'object')
  const items = chosen.length ? chosen : await getTestimonials(site.locale)
  if (!items.length) return null
  const b = band(props)
  const t9 = copy(site.locale)
  const pad = (n: number) => String(n).padStart(2, '0')
  // Fuera de la portada (casos de éxito): columna editorial con clientes y foto, citas apiladas.
  const editorial = props.page !== 'inicio'
  const companies = items
    .map((t) => (typeof t === 'object' ? t.company : null))
    .filter((c): c is string => !!c)
  const quotes = (
    <div className={`grid gap-5 ${editorial ? '' : 'lg:grid-cols-2'}`}>
      {items.map((t, i) =>
        typeof t === 'object' ? (
          <figure
            key={t.id}
            {...reveal('up', i, 100)}
            className="group relative flex flex-col overflow-hidden rounded-card border border-line bg-white p-7 sm:p-10"
          >
            <span
              className="absolute inset-y-0 left-0 w-[3px] origin-top scale-y-0 bg-accent transition duration-500 group-hover:scale-y-100"
              aria-hidden
            />
            <div className="flex items-center justify-between gap-4 text-[0.68rem] font-semibold tracking-[0.14em] text-muted uppercase">
              <span className="truncate">{t.company}</span>
              <span className="whitespace-nowrap tabular-nums">
                {pad(i + 1)} / {pad(items.length)}
              </span>
            </div>
            <span className={`${serif} mt-6 block text-6xl leading-[0.6] text-accent`} aria-hidden>
              “
            </span>
            <blockquote className="mt-2 mb-8 font-display text-[1.2rem] leading-relaxed text-ink sm:text-[1.35rem]">
              {t.quote}
            </blockquote>
            <figcaption className="mt-auto flex items-center gap-4 border-t border-line pt-6">
              {hasMedia(t.logo) ? (
                <span className="relative size-12 shrink-0 overflow-hidden rounded-ui bg-white ring-1 ring-line">
                  <Photo
                    media={t.logo}
                    size="thumb"
                    sizes="48px"
                    className="!object-contain p-1.5"
                  />
                </span>
              ) : (
                <span
                  className={`${serif} grid size-12 shrink-0 place-items-center rounded-full bg-ink text-sm text-white`}
                >
                  {initials(t.author)}
                </span>
              )}
              <span className="min-w-0">
                <span className="block font-semibold text-ink">{t.author}</span>
                <span className="block text-sm text-muted">
                  {[t.position, t.company].filter(Boolean).join(' · ')}
                </span>
              </span>
            </figcaption>
          </figure>
        ) : null,
      )}
    </div>
  )
  if (editorial) {
    return (
      <section className={`${b.className} py-16 sm:py-24`}>
        <div className="container-site grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <div className="lg:sticky lg:top-28">
              <SectionHead
                eyebrow={block.eyebrow}
                title={block.title}
                dark={b.dark}
                layout="stack"
                className="!mb-8"
              />
              {companies.length > 0 && (
                <div {...reveal('up', 1)} className="border-t border-line pt-6">
                  <p className="text-[0.68rem] font-semibold tracking-[0.14em] text-muted uppercase">
                    {t9.trustedBy}
                  </p>
                  <ul className="mt-3 space-y-2">
                    {companies.map((c) => (
                      <li key={c} className={`${serif} flex items-center gap-3 text-lg text-ink`}>
                        <span className="h-px w-4 bg-accent" aria-hidden />
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              <div
                {...reveal('mask', 2)}
                className="relative mt-8 hidden aspect-[4/3] overflow-hidden rounded-card ring-1 ring-line lg:block"
              >
                <Photo demo="consult-women" alt="" sizes="35vw" />
              </div>
            </div>
          </div>
          {quotes}
        </div>
      </section>
    )
  }
  return (
    <section className={`${b.className} py-16 sm:py-24`}>
      <div className="container-site">
        <SectionHead eyebrow={block.eyebrow} title={block.title} dark={b.dark} layout="stack" />
        {quotes}
      </div>
    </section>
  )
}

// ─── Actualidad fiscal (publicaciones) ─────────────────────────────────────────────────────────
const categoryLabel = (dict: Dictionary, c: string) =>
  dict.blog.categories[c as keyof Dictionary['blog']['categories']] ?? c

/** Fila de publicación: fecha, categoría, título, extracto y miniatura. */
export function PostRow({
  post,
  site,
  thumb = true,
  excerpt = true,
}: {
  post: Post
  site: Site
  thumb?: boolean
  excerpt?: boolean
}) {
  const day = formatDate(post.publishedAt, site.locale, { day: '2-digit' })
  const month = formatDate(post.publishedAt, site.locale, {
    month: 'short',
    year: 'numeric',
  })?.replace('.', '')
  const demo = photoForPost(post.slug)
  return (
    <Link
      href={href(site.locale, 'blog', post.slug ?? '')}
      className="group grid grid-cols-[3.5rem_1fr] gap-4 py-5 sm:grid-cols-[4.5rem_1fr_auto] sm:gap-6"
    >
      <span className="pt-0.5">
        {day && (
          <time dateTime={post.publishedAt ?? undefined} className="block">
            <span className={`${serif} block text-2xl leading-none text-ink tabular-nums`}>
              {day}
            </span>
            <span className="mt-1 block text-[0.65rem] font-semibold tracking-[0.06em] text-muted uppercase">
              {month}
            </span>
          </time>
        )}
      </span>
      <span className="min-w-0">
        <span className="text-[0.68rem] font-semibold tracking-[0.14em] text-accent uppercase">
          {categoryLabel(site.dict, post.category)}
        </span>
        <span
          className={`${serif} mt-1.5 block text-lg leading-snug text-ink transition group-hover:text-accent sm:text-[1.2rem]`}
        >
          {post.title}
        </span>
        {excerpt && post.excerpt && (
          <span className="mt-1.5 line-clamp-2 block text-sm leading-relaxed text-muted">
            {post.excerpt}
          </span>
        )}
      </span>
      {thumb && hasPhoto(post.cover, demo) && (
        <span className="relative hidden h-20 w-28 overflow-hidden rounded-ui bg-surface sm:block">
          <Photo
            media={post.cover}
            demo={demo}
            size="thumb"
            sizes="112px"
            className="transition duration-500 group-hover:scale-105"
          />
        </span>
      )}
    </Link>
  )
}

/** Publicación destacada: portada grande con categoría, fecha y extracto. */
export function FeaturedPost({
  post,
  site,
  priority = false,
}: {
  post: Post
  site: Site
  priority?: boolean
}) {
  const t = copy(site.locale)
  const demo = photoForPost(post.slug)
  const date = formatDate(post.publishedAt, site.locale)
  return (
    <Link
      href={href(site.locale, 'blog', post.slug ?? '')}
      className="group flex h-full flex-col overflow-hidden rounded-card border border-line bg-white"
    >
      <span className="relative block aspect-[16/9] overflow-hidden bg-surface">
        {hasPhoto(post.cover, demo) && (
          <Photo
            media={post.cover}
            demo={demo}
            size="card"
            priority={priority}
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="transition duration-700 group-hover:scale-[1.03]"
          />
        )}
        <span className="absolute top-4 left-4 rounded-[6px] bg-white px-2.5 py-1 text-[0.65rem] font-semibold tracking-[0.12em] text-accent uppercase">
          {t.featured}
        </span>
      </span>
      <span className="flex flex-1 flex-col p-6 sm:p-8">
        <span className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
          <span className="font-semibold tracking-[0.14em] text-accent uppercase">
            {categoryLabel(site.dict, post.category)}
          </span>
          {date && <time dateTime={post.publishedAt ?? undefined}>{date}</time>}
        </span>
        <span
          className={`${serif} mt-3 block text-2xl leading-snug text-ink transition group-hover:text-accent sm:text-[1.7rem]`}
        >
          {post.title}
        </span>
        {post.excerpt && (
          <span className="mt-3 block leading-relaxed text-muted">{post.excerpt}</span>
        )}
        <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-accent">
          {t.read} <Icon name="arrow" className="size-4 transition group-hover:translate-x-1" />
        </span>
      </span>
    </Link>
  )
}

/** Publicación en tarjeta: portada, categoría, fecha y título. */
export function PostTile({ post, site }: { post: Post; site: Site }) {
  const demo = photoForPost(post.slug)
  const date = formatDate(post.publishedAt, site.locale)
  return (
    <Link
      href={href(site.locale, 'blog', post.slug ?? '')}
      className="group flex h-full flex-col overflow-hidden rounded-card border border-line bg-white"
    >
      <span className="relative block aspect-[16/10] overflow-hidden bg-surface">
        {hasPhoto(post.cover, demo) && (
          <Photo
            media={post.cover}
            demo={demo}
            size="card"
            sizes="(min-width: 1024px) 30vw, 100vw"
            className="transition duration-700 group-hover:scale-[1.04]"
          />
        )}
      </span>
      <span className="flex flex-1 flex-col p-5">
        <span className="flex flex-wrap items-center gap-x-3 text-xs text-muted">
          <span className="font-semibold tracking-[0.12em] text-accent uppercase">
            {categoryLabel(site.dict, post.category)}
          </span>
          {date && <time dateTime={post.publishedAt ?? undefined}>{date}</time>}
        </span>
        <span
          className={`${serif} mt-2 block text-lg leading-snug text-ink transition group-hover:text-accent`}
        >
          {post.title}
        </span>
      </span>
    </Link>
  )
}

// Ejemplos con los temas que MSA ya publica en Instagram, mientras no haya artículos en el blog.
const insightExamples = [
  {
    tag: 'Alerta fiscal',
    title: '¿Superas los B/. 36,000 anuales? Lo que cambia con la factura electrónica',
  },
  {
    tag: 'Cumplimiento',
    title: 'Informe 03 de la DGI y planilla SIPE: cómo se relacionan y cuándo se presentan',
  },
  {
    tag: 'Laboral',
    title: '¿Tu empresa trabaja en días feriados? Recargos y excepciones según la ley',
  },
]

export async function ConfianzaInsights(props: OverrideProps<'latestPosts'>) {
  const { block, site } = props
  const t = copy(site.locale)
  const posts = await getPosts(site.locale, {
    category: block.category ?? 'all',
    limit: Math.max(4, block.limit ?? 3),
  })
  const b = band(props)
  const [first, ...rest] = posts
  const more = <TextLink href={href(site.locale, 'blog')}>{t.allPosts}</TextLink>
  return (
    <section className={`${b.className} py-16 sm:py-24`}>
      <div className="container-site">
        <SectionHead eyebrow={block.eyebrow || t.insights} title={block.title} aside={more} />
        {posts.length > 0 && posts.length < 4 ? (
          <div className="grid gap-5 md:grid-cols-3">
            {posts.map((p, i) => (
              <div key={p.id} {...reveal('up', i, 80)}>
                <PostTile post={p} site={site} />
              </div>
            ))}
          </div>
        ) : first ? (
          <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-12">
            <div {...reveal('up')}>
              <FeaturedPost post={first} site={site} />
            </div>
            {rest.length > 0 && (
              <ul {...reveal('up', 1)} className="divide-y divide-line border-y border-line">
                {rest.slice(0, 4).map((p) => (
                  <li key={p.id}>
                    <PostRow post={p} site={site} thumb={false} />
                  </li>
                ))}
              </ul>
            )}
          </div>
        ) : (
          <div className="grid gap-px overflow-hidden rounded-card border border-line bg-line md:grid-cols-3">
            {insightExamples.map((e) => (
              <Link
                key={e.title}
                href={href(site.locale, 'blog')}
                className="group flex min-h-[220px] flex-col bg-white p-7"
              >
                <span className="text-xs font-semibold tracking-[0.14em] text-accent uppercase">
                  {e.tag}
                </span>
                <h3
                  className={`${serif} mt-4 text-xl leading-snug text-ink group-hover:text-accent`}
                >
                  {e.title}
                </h3>
                <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-ink">
                  {t.read}{' '}
                  <Icon name="arrow" className="size-4 transition group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

// ─── Preguntas frecuentes ──────────────────────────────────────────────────────────────────────
export function FaqAccordion({
  items,
  name,
}: {
  items: { id?: string | null; question: string; answer: string }[]
  name: string
}) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((item, i) => (
        <details
          key={item.id ?? i}
          name={name}
          className="cz-faq group"
          {...(i === 0 ? { open: true } : {})}
        >
          <summary className="flex cursor-pointer list-none items-start gap-4 py-5 sm:gap-6 [&::-webkit-details-marker]:hidden">
            <span className="mt-1 w-6 shrink-0 text-xs font-semibold text-muted tabular-nums">
              {String(i + 1).padStart(2, '0')}
            </span>
            <span
              className={`${serif} flex-1 text-lg leading-snug text-ink transition group-hover:text-accent sm:text-[1.2rem]`}
            >
              {item.question}
            </span>
            <span className="relative mt-1 grid size-7 shrink-0 place-items-center rounded-full border border-line text-ink transition group-open:border-accent group-open:bg-accent group-open:text-white">
              <span className="absolute h-px w-3 bg-current" />
              <span className="absolute h-3 w-px bg-current transition group-open:scale-y-0" />
            </span>
          </summary>
          <div className="cz-faq-body pr-11 pb-6 pl-10 sm:pl-12">
            <p className="max-w-2xl leading-relaxed text-muted">{item.answer}</p>
          </div>
        </details>
      ))}
    </div>
  )
}

export function ConfianzaFaq(props: OverrideProps<'faq'>) {
  const { block, site } = props
  if (!block.items?.length) return null
  const t = copy(site.locale)
  const wa = whatsappHref(site.settings.whatsappNumber, site.whatsappMessage)
  const b = band(props)
  return (
    <section className={`${b.className} py-16 sm:py-24`}>
      <div className="container-site grid gap-10 lg:grid-cols-12 lg:gap-x-16 lg:gap-y-8">
        <div className="lg:col-span-4">
          <SectionHead
            eyebrow={block.eyebrow}
            title={block.title}
            layout="stack"
            className="!mb-0"
          />
        </div>
        <div {...reveal('up', 1)} className="lg:col-span-8 lg:row-span-2">
          <FaqAccordion items={block.items} name={`faq-${block.id ?? props.index}`} />
        </div>
        <div
          {...reveal('up', 2)}
          className="self-start rounded-card border border-line bg-white p-6 lg:col-span-4"
        >
          <p className={`${serif} text-lg text-ink`}>{t.noAnswer}</p>
          <p className="mt-2 text-sm leading-relaxed text-muted">{t.noAnswerText}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {wa && (
              <ButtonLink
                link={{ href: wa, external: true, kind: 'whatsapp' }}
                label="WhatsApp"
                variant="whatsapp"
              />
            )}
            <ButtonLink
              link={site.booking}
              label={site.dict.nav.book}
              variant="outline"
              arrow={false}
            />
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── Cierre ────────────────────────────────────────────────────────────────────────────────────
/** Ficha para bandas oscuras: próximo vencimiento (calculado desde hoy), líneas directas y estado de la oficina. */
export function ContactCard({ site }: { site: Site }) {
  const t = copy(site.locale)
  const s = site.settings
  const next = deadlineItems(site, 1)[0]
  const label = { urgent: t.urgent, soon: t.soon, scheduled: t.scheduled }
  return (
    <div className="rounded-card border border-white/12 bg-white/[0.04] p-6 backdrop-blur-sm sm:p-7">
      {next && (
        <div className="pb-5">
          <p className="text-[0.68rem] font-semibold tracking-[0.14em] text-white/50 uppercase">
            {t.nextDeadline}
          </p>
          <div className="mt-4 flex items-center gap-4">
            <time
              dateTime={next.date}
              className="grid w-16 shrink-0 place-items-center rounded-ui bg-white py-2 text-center text-ink"
            >
              <span className={`${serif} text-2xl leading-none tabular-nums`}>{next.day}</span>
              <span className="mt-1 text-[0.62rem] font-semibold tracking-[0.08em] text-muted uppercase">
                {next.month}
              </span>
            </time>
            <span className="min-w-0">
              <span className="block leading-snug font-semibold text-white">{next.title}</span>
              <span className="mt-1.5 flex flex-wrap items-center gap-2 text-xs text-white/60">
                {next.left} · {next.areaLabel}
                {deadlineState(next) === 'urgent' && (
                  <StatusChip state="urgent">{label.urgent}</StatusChip>
                )}
              </span>
            </span>
          </div>
        </div>
      )}
      {s.phones && s.phones.length > 0 && (
        <ul className={`space-y-2.5 text-sm ${next ? 'border-t border-white/10 pt-5' : ''}`}>
          {s.phones.map((p) => (
            <li key={p.id ?? p.number}>
              <a
                href={`tel:${p.number.replace(/[^\d+]/g, '')}`}
                className="inline-flex items-center gap-3 text-white/85 tabular-nums hover:text-white"
              >
                <Icon name="phone" className="size-4 text-[#9db7ff]" />
                {p.number}
              </a>
            </li>
          ))}
        </ul>
      )}
      <p className="mt-5 border-t border-white/10 pt-4 text-xs text-white/70">
        <OfficeStatus t={site.dict.tools} locale={site.locale} />
      </p>
    </div>
  )
}

export function ConfianzaCta(props: OverrideProps<'cta'>) {
  const { block, site } = props
  const primary = resolveLink(block.primary, linkCtx(site))
  const secondary = resolveLink(block.secondary, linkCtx(site))
  return (
    <section className={`${band(props).className} relative overflow-hidden`}>
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-64 -left-40 size-[620px] rounded-full bg-[radial-gradient(closest-side,rgba(31,79,209,0.35),transparent)]"
      />
      <div className="container-site relative grid gap-12 py-20 sm:py-24 lg:grid-cols-[1.4fr_1fr] lg:items-center lg:gap-20">
        <div {...reveal('up')}>
          <h2 className={`${serif} text-[2.3rem] leading-[1.08] sm:text-[3.3rem]`}>
            <Highlight text={block.title} dark />
          </h2>
          {block.text && (
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg">
              {block.text}
            </p>
          )}
          {(primary || secondary) && (
            <div className="mt-9 flex flex-wrap gap-3">
              {primary && (
                <ButtonLink
                  link={primary}
                  label={primary.label || site.dict.nav.book}
                  arrow={false}
                />
              )}
              {secondary && (
                <ButtonLink
                  link={secondary}
                  label={secondary.label || 'WhatsApp'}
                  variant="glass"
                  arrow={false}
                />
              )}
            </div>
          )}
        </div>
        <div {...reveal('up', 1)}>
          <ContactCard site={site} />
        </div>
      </div>
    </section>
  )
}
