// Propuesta D · Dinámica — bloques del builder. Retícula "bento" de mosaicos redondeados (22px),
// titulares condensados en mayúsculas, acento azul hielo y movimiento ágil pero sobrio
// (mosaicos escalonados al entrar, conteos, barras que crecen, elevación al pasar el mouse).
import Link from 'next/link'
import { ButtonLink } from '@/components/ButtonLink'
import { Highlight } from '@/components/Highlight'
import { Icon } from '@/components/Icon'
import { MediaImage, hasMedia } from '@/components/Media'
import { Photo, hasPhoto } from '@/components/Photo'
import { RichText } from '@/components/RichText'
import { deadlineItems } from '@/components/live/deadlines'
import { CountUp } from '@/components/motion/CountUp'
import { reveal } from '@/components/motion/reveal'
import { fill, href, type Dictionary } from '@/i18n'
import { industryPhoto, photoForPerson, photoForPost, photoForService, photoSets, type DemoPhotoKey } from '@/lib/demo-photos'
import { bookingLink, resolveLink, whatsappHref, type ResolvedLink } from '@/lib/links'
import { getPosts, getServices, getTeam, getTestimonials } from '@/lib/payload'
import type { Site } from '@/lib/site'
import type { Post, Service } from '@/payload-types'
import { findBlock, type OverrideProps } from '../shared'
import { copyFor } from './copy'
import { DinamicaTestimonialsCarousel } from './DinamicaTestimonials'
import { ItbmsTile, OfficeChip, OfficeTile, XiiiTile } from './Live'
import { ArrowBox, MoreLink, SectionHead, SmartLink, heading, initials, linkCtx, pad } from './ui'

export { DinamicaHero } from './Hero'

/* ─────────────────────────── Bento de accesos ─────────────────────────── */

/** Barras que crecen al entrar en pantalla. */
function Bars() {
  const h = [32, 48, 40, 64, 56, 82, 100]
  return (
    <div className="flex h-32 items-end gap-2" aria-hidden>
      {h.map((v, i) => (
        <span
          key={i}
          className="grow-bar flex-1 rounded-t-md bg-gradient-to-t from-pop/50 to-pop"
          style={{ height: `${v}%`, '--i': i } as React.CSSProperties}
        />
      ))}
    </div>
  )
}

/** Anillo de N segmentos (áreas). */
function Ring({ n = 7, value }: { n?: number; value: string }) {
  const r = 52
  const c = 2 * Math.PI * r
  const seg = c / n
  return (
    <div className="relative size-28 shrink-0 sm:size-36" aria-hidden>
      <svg viewBox="0 0 140 140" className="dn-spin-in size-full">
        {Array.from({ length: n }).map((_, i) => (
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
      </svg>
      <span className="absolute inset-0 grid place-items-center font-display text-4xl font-bold text-ink">
        <CountUp value={value} />
      </span>
    </div>
  )
}

export function DinamicaHighlights({ block, site, blocks }: OverrideProps<'highlights'>) {
  const c = copyFor(site.locale).highlights
  const stats = findBlock(blocks, 'stats')?.items ?? []
  const years = stats[0]?.value ?? '18+'
  const areas = stats[1]?.value ?? '7'
  const [about, book, cases] = block.items ?? []
  const ctx = linkCtx(site)
  const aboutLink = about && resolveLink(about.link, ctx)
  const bookLink = book && resolveLink(book.link, ctx)
  const casesLink = cases && resolveLink(cases.link, ctx)
  const quoteAuthor = cases?.text?.split(/\s+[—-]\s+/)[0] ?? ''

  return (
    <section className="py-20 sm:py-28">
      <div className="container-site">
        <SectionHead title={c.title} intro={site.dict.meta.defaultDescription} />

        <div className="grid auto-rows-[minmax(220px,auto)] grid-cols-1 gap-3 md:grid-cols-3">
          {/* Años */}
          <div {...reveal('up', 0, 70)} className="md:row-span-2">
            <div className="dn-tile dn-dark flex h-full flex-col justify-between gap-8 bg-ink p-7 text-white">
              <p className="text-lg text-pop">{c.yearsLead}</p>
              <Bars />
              <p className="font-display text-8xl leading-none font-bold text-pop">
                <CountUp value={years} /> <span className="text-2xl font-semibold text-white/80 uppercase">{c.years}</span>
              </p>
            </div>
          </div>

          {/* Áreas */}
          <div {...reveal('up', 1, 70)}>
            <div className="dn-tile flex h-full items-center justify-between gap-4 bg-surface p-6 sm:p-7">
              <div className="min-w-0">
                <p className="font-display text-[1.6rem] leading-none font-bold text-ink uppercase sm:text-3xl">{c.areasTitle}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted">{c.areasText}</p>
              </div>
              <Ring n={Number(areas) || 7} value={areas} />
            </div>
          </div>

          {/* Estado (maqueta) */}
          <div {...reveal('up', 2, 70)}>
            <div className="dn-tile flex h-full flex-col bg-surface p-7">
              <p className="flex items-center justify-between font-display text-3xl leading-none font-bold text-ink uppercase">
                {c.upToDate}
                <span className="soft-pulse size-2.5 rounded-full bg-accent" aria-hidden />
              </p>
              <div className="mt-6 space-y-2.5 rounded-2xl bg-white p-4 shadow-[0_20px_40px_-25px_rgba(10,15,44,0.5)]">
                {c.rows.map((r) => (
                  <p key={r} className="flex items-center justify-between gap-3 text-sm text-ink">
                    {r}
                    <span className="inline-flex items-center gap-1 rounded-full bg-pop px-2 py-0.5 text-[0.68rem] font-bold">
                      <Icon name="chevron" className="size-3" strokeWidth={2.6} />
                      {c.ok}
                    </span>
                  </p>
                ))}
              </div>
            </div>
          </div>

          {/* Quiénes somos (foto) */}
          {about && (
            <div {...reveal('up', 3, 70)}>
              <Link
                href={aboutLink?.href ?? href(site.locale, 'nosotros')}
                className="group dn-tile dn-lift flex h-full min-h-[240px] flex-col justify-between bg-accent p-7 text-white"
              >
                <div className="dn-zoom absolute inset-0 -z-10 opacity-45">
                  <Photo media={about.image} demo="office-view" sizes="(min-width: 768px) 33vw, 100vw" />
                </div>
                <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-[#1f3a9e] via-[#2c4fbf]/80 to-[#2c4fbf]/30" />
                <p className="text-xs font-semibold tracking-[0.14em] text-white/80 uppercase">{about.label}</p>
                <p className="mt-6 text-2xl leading-snug font-semibold">{about.title}</p>
                <ArrowBox tone="white" size="sm" className="mt-6 self-end" />
              </Link>
            </div>
          )}

          {/* Agenda */}
          {book && bookLink && (
            <div {...reveal('up', 4, 70)}>
              <SmartLink link={bookLink} track="booking" className="group dn-tile dn-lift flex h-full flex-col justify-between bg-pop p-7 text-ink">
                <p className={`${heading} text-4xl`}>{book.title}</p>
                {book.text && <p className="mt-4 text-sm font-medium text-ink/70">{book.text}</p>}
                <ArrowBox tone="line" size="md" className="mt-6 self-end" />
              </SmartLink>
            </div>
          )}

          {/* Casos */}
          {cases && (
            <div {...reveal('up', 5, 70)} className="md:col-span-2">
              <Link
                href={casesLink?.href ?? href(site.locale, 'casos-de-exito')}
                className="group dn-tile dn-lift flex h-full flex-col justify-between gap-6 bg-surface p-7 sm:flex-row sm:items-end"
              >
                <div>
                  <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.14em] text-muted uppercase">
                    <Icon name="quote" className="size-5 text-accent" />
                    {cases.label}
                  </p>
                  <p className="mt-5 text-2xl leading-snug font-semibold text-ink sm:text-3xl">{cases.title}</p>
                  {cases.text && (
                    <p className="mt-5 flex items-center gap-3 text-sm text-muted">
                      {quoteAuthor && (
                        <span className="grid size-10 place-items-center rounded-full bg-ink font-display text-base font-bold text-pop" aria-hidden>
                          {initials(quoteAuthor)}
                        </span>
                      )}
                      {cases.text}
                    </p>
                  )}
                </div>
                <ArrowBox tone="line" size="md" className="text-ink" />
              </Link>
            </div>
          )}

          {/* Presencia regional */}
          <div {...reveal('up', 6, 70)}>
            <Link
              href={href(site.locale, 'contacto')}
              className="group dn-tile dn-lift flex h-full flex-col justify-between bg-[#0b1d7a] p-7 text-white"
            >
              <div aria-hidden className="dn-dots absolute inset-0 -z-10 text-white/15" />
              <p className="text-xs font-semibold tracking-[0.14em] text-white/60 uppercase">{c.regional}</p>
              <ul className="mt-6 space-y-1.5 font-display text-3xl font-bold uppercase">
                {c.regions.map((r, i) => (
                  <li key={r} className="flex items-center gap-3">
                    <span className={`size-2.5 rounded-full ${i < 2 ? 'bg-pop' : 'bg-white/50'}`} />
                    {r}
                  </li>
                ))}
              </ul>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────── Cifras ─────────────────────────── */

export function DinamicaStats({ block, blocks }: OverrideProps<'stats'>) {
  // En la portada grande las cifras ya van dentro del hero.
  const hero = blocks[0]
  if (hero?.blockType === 'hero' && hero.size !== 'compact') return null
  const items = block.items ?? []
  if (!items.length) return null
  const tones = [
    'bg-ink text-white dn-dark',
    'bg-pop text-ink',
    'bg-gradient-to-br from-[#1f3a9e] to-[#2c4fbf] text-white dn-dark',
    'bg-surface text-ink',
  ]
  return (
    <section className="py-12 sm:py-16">
      <div className="container-site">
        <dl className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {items.map((s, i) => (
            <div key={s.id ?? i} {...reveal('up', i, 80)}>
              <div className={`dn-tile flex h-full min-h-[190px] flex-col p-5 sm:min-h-[220px] sm:p-7 ${tones[i % tones.length]}`}>
                {i % 4 === 2 && <div aria-hidden className="dn-dots absolute inset-0 -z-10 text-white/10" />}
                <span className="font-display text-sm font-bold opacity-60">{pad(i + 1)}</span>
                <dt className="order-3 mt-2 text-sm leading-snug opacity-75">{s.label}</dt>
                <dd className="order-2 mt-auto font-display text-[2.6rem] leading-none font-bold whitespace-nowrap sm:text-6xl lg:text-[3.2rem] xl:text-[4.2rem]">
                  <CountUp value={s.value} />
                </dd>
              </div>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

/* ─────────────────────────── Servicios ─────────────────────────── */

const lgSpan = { 1: 'lg:col-span-1', 2: 'lg:col-span-2', 3: 'lg:col-span-3', 4: 'lg:col-span-4' } as const

function ServiceTile({ service, site, big, index }: { service: Service; site: Site; big: boolean; index: number }) {
  return (
    <Link href={href(site.locale, 'servicios', service.slug ?? '')} className="group dn-tile dn-lift flex h-full flex-col bg-ink text-white">
      <div className="dn-zoom absolute inset-0 -z-10">
        <Photo
          media={service.image}
          demo={photoForService(service.slug)}
          size={big ? 'wide' : 'card'}
          sizes={big ? '(min-width: 1024px) 50vw, 100vw' : '(min-width: 1024px) 25vw, 50vw'}
        />
      </div>
      <div aria-hidden className="dn-shade absolute inset-0 -z-10" />
      <div className="flex items-start justify-between gap-3 p-4 sm:p-5">
        <span className="grid size-10 place-items-center rounded-xl bg-pop text-ink">
          <Icon name={service.icon ?? 'shield'} className="size-5" />
        </span>
        <ArrowBox tone="glass" size="sm" />
      </div>
      <div className="mt-auto p-4 sm:p-6">
        <p className="font-display text-sm font-bold text-pop">{pad(index + 1)}</p>
        <h3 className={`${heading} mt-1 ${big ? 'text-4xl sm:text-6xl' : 'text-[1.45rem] sm:text-[1.7rem]'}`}>{service.title}</h3>
        {service.summary &&
          (big ? (
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/80 sm:text-base">{service.summary}</p>
          ) : (
            <p className="mt-2 line-clamp-3 max-h-0 overflow-hidden text-sm leading-relaxed text-white/80 opacity-0 transition-all duration-500 group-hover:max-h-24 group-hover:opacity-100">
              {service.summary}
            </p>
          ))}
      </div>
    </Link>
  )
}

/** Bento de servicios: el primero grande y el resto en mosaicos con foto; cierra con `end`. */
export function ServiceBento({ services, site, end }: { services: Service[]; site: Site; end?: React.ReactNode }) {
  const n = services.length
  const base = 4 + Math.max(0, n - 1)
  const endSpan = ((4 - (base % 4)) % 4 || 4) as 1 | 2 | 3 | 4
  const endSmall = (n - 1) % 2 === 1
  return (
    <div className="grid auto-rows-[190px] grid-cols-2 gap-3 sm:auto-rows-[230px] lg:grid-cols-4 lg:auto-rows-[250px]">
      {services.map((s, i) => (
        <div key={s.id} {...reveal('up', i, 60)} className={i === 0 ? 'col-span-2 row-span-2' : ''}>
          <ServiceTile service={s} site={site} big={i === 0} index={i} />
        </div>
      ))}
      {end && (
        <div {...reveal('up', n, 60)} className={`${endSmall ? 'col-span-1' : 'col-span-2'} ${lgSpan[endSpan]}`}>
          {end}
        </div>
      )}
    </div>
  )
}

/** Mosaico azul hielo de cierre del bento (ver todos / explorador). */
export function PopEndTile({ link, label, caption }: { link: { href: string; external?: boolean }; label: string; caption?: string }) {
  return (
    <SmartLink link={link} className="group dn-tile dn-lift flex h-full flex-col justify-between bg-pop p-5 text-ink sm:p-7">
      {caption && <p className="text-xs font-semibold tracking-[0.14em] uppercase opacity-70">{caption}</p>}
      <span className="mt-auto flex items-end justify-between gap-4">
        <span className={`${heading} text-3xl sm:text-4xl`}>{label}</span>
        <ArrowBox tone="ink" size="md" />
      </span>
    </SmartLink>
  )
}

export async function DinamicaServices({ block, site }: OverrideProps<'servicesGrid'>) {
  const services = await getServices(site.locale, { onlyFeatured: !!block.onlyFeatured })
  const c = copyFor(site.locale)
  const dark = block.theme === 'dark'
  const all = href(site.locale, 'servicios')

  if (block.variant === 'chips') {
    return (
      <section className={`py-16 sm:py-24 ${dark ? 'dn-grad on-dark text-white' : ''}`}>
        <div className="container-site">
          <SectionHead eyebrow={block.eyebrow} title={block.title} intro={block.intro} dark={dark} center />
          <ul className="flex flex-wrap justify-center gap-2">
            {services.map((s) => (
              <li key={s.id}>
                <Link
                  href={href(site.locale, 'servicios', s.slug ?? '')}
                  className={`inline-flex items-center gap-2 rounded-full py-1.5 pr-4 pl-1.5 text-sm font-semibold transition ${
                    dark ? 'bg-white/10 text-white hover:bg-pop hover:text-ink' : 'bg-surface text-ink hover:bg-ink hover:text-white'
                  }`}
                >
                  <span className="grid size-8 place-items-center rounded-full bg-pop text-ink">
                    <Icon name={s.icon ?? 'shield'} className="size-4" />
                  </span>
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    )
  }

  return (
    <section className="bg-surface py-20 sm:py-28">
      <div className="container-site">
        <SectionHead
          eyebrow={block.eyebrow}
          title={block.title}
          intro={block.intro}
          action={<MoreLink href={all} label={site.dict.common.allServices} />}
        />
        {services.length ? (
          <ServiceBento
            services={services}
            site={site}
            end={<PopEndTile link={{ href: all }} label={c.services.seeAll} caption={`${services.length} ${c.services.areas}`} />}
          />
        ) : (
          <p className="text-muted">{site.dict.services.empty}</p>
        )}
      </div>
    </section>
  )
}

/* ─────────────────────────── Departamentos ─────────────────────────── */

export function DepartmentsBento({
  site,
  eyebrow,
  title,
  intro,
  action = 'booking',
  all = false,
  photo = 'consult-women',
  id = 'agendar',
  onSurface = false,
  className = '',
}: {
  site: Site
  eyebrow?: string | null
  title?: string | null
  intro?: string | null
  action?: 'booking' | 'whatsapp' | null
  all?: boolean
  photo?: DemoPhotoKey
  id?: string
  /** La sección va sobre gris: mosaicos en blanco */
  onSurface?: boolean
  className?: string
}) {
  const c = copyFor(site.locale).departments
  const departments = (site.settings.departments ?? []).filter((d) => all || d.showOnHome !== false)
  if (!departments.length) return null
  const odd = departments.length % 2 === 1
  return (
    <section id={id} className={`scroll-mt-24 py-20 sm:py-28 ${onSurface ? 'bg-surface' : ''} ${className}`}>
      <div className="container-site">
        <SectionHead eyebrow={eyebrow} title={title} intro={intro} />
        <div className="grid gap-3 lg:grid-cols-12">
          <div {...reveal('fade')} className="lg:col-span-5">
            <div className="dn-tile h-full min-h-[340px] bg-ink">
              <Photo demo={photo} sizes="(min-width: 1024px) 40vw, 100vw" className="parallax" />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#060d2e]/60 to-transparent" />
              <div className="float-y-slow absolute bottom-5 left-5 w-60 overflow-hidden rounded-2xl bg-white shadow-[0_24px_48px_-20px_rgba(10,15,44,0.6)]">
                {action === 'whatsapp' ? (
                  <>
                    <p className="flex items-center justify-center gap-2 bg-ink px-4 py-2.5 text-[0.68rem] font-bold tracking-[0.25em] text-white uppercase">
                      <Icon name="whatsapp" className="size-3.5 text-pop" />
                      WhatsApp
                    </p>
                    <p className="m-3 rounded-xl rounded-tl-sm bg-pop/60 p-3 text-xs leading-relaxed text-ink">
                      {fill(site.dict.whatsapp.department, { department: departments[0].name })}
                    </p>
                  </>
                ) : (
                  <>
                    <p className="bg-ink px-4 py-2.5 text-center text-[0.68rem] font-bold tracking-[0.25em] text-white uppercase">{c.online}</p>
                    <div className="space-y-2 p-4 text-sm text-ink">
                      {c.steps.map((s, i) => (
                        <p key={s} className="flex items-center justify-between gap-3">
                          <span className="flex items-center gap-2">
                            <span className="grid size-5 place-items-center rounded-full bg-pop font-display text-xs font-bold">{i + 1}</span>
                            {s}
                          </span>
                          <span className={`h-2 rounded-full ${i === 1 ? 'w-12 bg-ink' : 'w-9 bg-pop'}`} />
                        </p>
                      ))}
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
            {departments.map((d, i) => {
              const wa = whatsappHref(d.whatsappNumber || site.settings.whatsappNumber, fill(site.dict.whatsapp.department, { department: d.name }))
              const link = action === 'whatsapp' && wa ? { href: wa, external: true } : bookingLink(site.settings, site.locale, d.bookingUrl)
              return (
                <li key={d.id ?? i} {...reveal('up', i, 60)} className={odd && i === departments.length - 1 ? 'sm:col-span-2' : ''}>
                  <SmartLink
                    link={link}
                    track={`department-${action}`}
                    className={`group dn-tile dn-lift grid h-full grid-cols-[auto_1fr_auto] items-center gap-4 p-4 text-ink hover:bg-ink hover:text-white sm:min-h-[150px] sm:grid-cols-[1fr_auto] sm:items-start sm:gap-6 sm:p-6 ${
                      onSurface ? 'bg-white' : 'bg-surface'
                    }`}
                  >
                    <span className="grid size-11 place-items-center rounded-[14px] bg-pop text-ink">
                      <Icon name={action === 'whatsapp' ? 'whatsapp' : (d.icon ?? 'shield')} className="size-5" />
                    </span>
                    <span className="min-w-0 sm:col-span-2 sm:row-start-2 sm:self-end">
                      <span className="block font-display text-[1.45rem] leading-none font-bold uppercase sm:text-[1.7rem]">{d.name}</span>
                      {d.description && <span className="mt-2 block text-sm opacity-70">{d.description}</span>}
                    </span>
                    <Icon
                      name="arrowUpRight"
                      className="size-5 opacity-50 transition group-hover:rotate-45 group-hover:text-pop group-hover:opacity-100 sm:col-start-2 sm:row-start-1"
                    />
                  </SmartLink>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}

export function DinamicaDepartments({ block, site }: OverrideProps<'departments'>) {
  return <DepartmentsBento site={site} eyebrow={block.eyebrow} title={block.title} intro={block.intro} action={block.action} />
}

/* ─────────────────────────── Contenido ─────────────────────────── */

type Lexical = { root?: { children?: { type?: string }[] } } | null | undefined

export function DinamicaContent({ block }: OverrideProps<'content'>) {
  const mist = block.theme === 'mist'
  const dark = block.theme === 'dark'
  const nodes = (block.body as Lexical)?.root?.children ?? []
  const short = nodes.length <= 2 && nodes.every((n) => n.type === 'paragraph')
  return (
    <section className={`py-16 sm:py-24 ${mist ? 'bg-surface' : ''} ${dark ? 'dn-grad-soft on-dark text-white' : ''}`}>
      <div className="container-site grid gap-3 lg:grid-cols-12">
        <div {...reveal('up')} className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            {block.eyebrow && <p className={`dn-eyebrow mb-5 ${dark ? 'text-white/70' : 'text-muted'}`}>{block.eyebrow}</p>}
            {block.title && (
              <h2 className={`${heading} text-[2.6rem] sm:text-6xl ${dark ? 'text-white' : 'text-ink'}`}>
                <Highlight text={block.title} dark={dark} />
              </h2>
            )}
          </div>
        </div>
        <div {...reveal('up', 1)} className="lg:col-span-7">
          <div className={`dn-tile p-7 sm:p-10 ${dark ? 'dn-glass' : mist ? 'bg-white' : 'bg-surface'}`}>
            <RichText
              data={block.body}
              className={`dn-prose ${short ? '!text-xl !leading-relaxed sm:!text-2xl' : ''} ${short && !dark ? '!text-ink' : ''}`}
            />
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────── Imagen + texto ─────────────────────────── */

export function DinamicaImageText({ block, site, page }: OverrideProps<'imageText'>) {
  const c = site.dict.contact
  const demo: DemoPhotoKey = page === 'cultura-msa' ? 'kickoff-room' : page === 'nosotros' ? 'city-towers' : 'office-open'
  const imageLeft = block.imagePosition === 'left'
  const link = resolveLink(block.link, linkCtx(site))
  const offices = page === 'nosotros' ? (site.settings.offices ?? []) : []
  const photoFirst = hasPhoto(block.image, demo)
  return (
    <section className="py-16 sm:py-24">
      <div className="container-site grid gap-3 lg:grid-cols-12">
        {photoFirst && (
          <div {...reveal('mask')} className={`lg:col-span-6 ${imageLeft ? '' : 'lg:order-2'}`}>
            <div className="dn-tile aspect-[4/3] h-full bg-ink lg:aspect-auto lg:min-h-[480px]">
              <Photo media={block.image} demo={demo} size="wide" sizes="(min-width: 1024px) 50vw, 100vw" className="parallax" />
              {block.eyebrow && <span className="dn-chip absolute top-5 left-5">{block.eyebrow}</span>}
            </div>
          </div>
        )}
        <div {...reveal('up', 1)} className={photoFirst ? 'lg:col-span-6' : 'lg:col-span-12'}>
          <div className="dn-tile flex h-full flex-col bg-surface p-7 sm:p-10 lg:p-12">
            {block.eyebrow && <p className="dn-eyebrow mb-5 text-muted">{block.eyebrow}</p>}
            <h2 className={`${heading} text-[2.6rem] text-ink sm:text-6xl`}>
              <Highlight text={block.title} />
            </h2>
            <RichText data={block.body} className="dn-prose mt-6" />
            {offices.length > 0 && (
              <ul className="mt-8 grid gap-2 sm:grid-cols-3">
                {offices.map((o, i) => (
                  <li key={o.id ?? i} className="flex flex-col gap-3 rounded-2xl bg-white p-4">
                    <span className={`size-2.5 rounded-full ${o.status === 'soon' ? 'bg-line' : o.status === 'international' ? 'bg-accent' : 'bg-pop'}`} />
                    <span className="font-display text-xl leading-none font-bold text-ink uppercase">{o.name}</span>
                    {o.status === 'soon' && <span className="dn-chip is-line self-start !py-0.5 !text-[0.65rem]">{c.soon}</span>}
                    {o.status === 'international' && <span className="dn-chip self-start !py-0.5 !text-[0.65rem]">{c.international}</span>}
                  </li>
                ))}
              </ul>
            )}
            {link && (
              <div className="mt-auto pt-8">
                <ButtonLink link={link} label={link.label || site.dict.common.learnMore} />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────── Features: sectores, misión, valores, vida en MSA ─────────────────────────── */

const sectorPhotos: DemoPhotoKey[] = [
  industryPhoto.comercio,
  industryPhoto.construccion,
  industryPhoto.logistica,
  'team-dinner',
  industryPhoto.agro,
  industryPhoto.servicios,
]
const sectorSpans = ['col-span-2 row-span-2', 'col-span-2', '', '', 'col-span-2', 'col-span-2']

export function DinamicaFeatures({ block, page }: OverrideProps<'features'>) {
  const items = block.items ?? []
  if (!items.length) return null
  const mist = block.theme === 'mist'
  const head = <SectionHead eyebrow={block.eyebrow} title={block.title} intro={block.intro} />

  // Misión y visión
  if (items.length === 2) {
    const [a, b] = items
    return (
      <section className={`py-20 sm:py-28 ${mist ? 'bg-surface' : ''}`}>
        <div className="container-site">
          {head}
          <div className="grid gap-3 lg:grid-cols-[1fr_0.8fr_1fr]">
            <div {...reveal('up', 0)}>
              <div className="dn-tile dn-dark flex h-full flex-col bg-ink p-7 text-white sm:p-10">
                <span className="grid size-12 place-items-center rounded-[14px] bg-pop text-ink">
                  <Icon name={a.icon ?? 'compliance'} className="size-6" />
                </span>
                <h3 className={`${heading} mt-10 text-6xl text-pop sm:text-7xl`}>{a.title}</h3>
                {a.text && <p className="mt-5 text-lg leading-relaxed text-white/80">{a.text}</p>}
              </div>
            </div>
            <div {...reveal('zoom', 1)}>
              <div className="dn-tile h-full min-h-[280px] bg-ink">
                <Photo demo="meeting-table" sizes="(min-width: 1024px) 28vw, 100vw" className="ken-burns" />
              </div>
            </div>
            <div {...reveal('up', 2)}>
              <div className="dn-tile flex h-full flex-col bg-pop p-7 text-ink sm:p-10">
                <span className="grid size-12 place-items-center rounded-[14px] bg-ink text-pop">
                  <Icon name={b.icon ?? 'finance'} className="size-6" />
                </span>
                <h3 className={`${heading} mt-10 text-6xl sm:text-7xl`}>{b.title}</h3>
                {b.text && <p className="mt-5 text-lg leading-relaxed text-ink/80">{b.text}</p>}
              </div>
            </div>
          </div>
        </div>
      </section>
    )
  }

  // Valores (sin texto)
  if (items.every((i) => !i.text)) {
    const rest = items.length % 4
    return (
      <section className={`py-20 sm:py-28 ${mist ? 'bg-surface' : ''}`}>
        <div className="container-site">
          {head}
          <ul className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {items.map((it, i) => (
              <li key={it.id ?? i} {...reveal('up', i, 60)}>
                <div
                  className={`group dn-tile dn-lift flex h-full min-h-[170px] flex-col justify-between gap-6 p-4 sm:min-h-[200px] sm:p-6 ${
                    i === 0 ? 'dn-dark bg-ink text-white' : mist ? 'bg-white text-ink' : 'bg-surface text-ink'
                  }`}
                >
                  <span className="flex items-center justify-between">
                    <span className={`font-display text-lg font-bold ${i === 0 ? 'text-pop' : 'text-accent'}`}>{pad(i + 1)}</span>
                    <span className={`grid size-10 place-items-center rounded-xl ${i === 0 ? 'bg-pop text-ink' : 'bg-pop/60 text-ink'}`}>
                      <Icon name={it.icon ?? 'shield'} className="size-5" />
                    </span>
                  </span>
                  <h3 className="font-display text-[1.2rem] leading-[0.95] font-bold uppercase min-[400px]:text-2xl sm:text-[1.75rem]">{it.title}</h3>
                </div>
              </li>
            ))}
            {rest > 0 && (
              <li {...reveal('zoom', items.length)} className={rest === 3 ? 'md:col-span-1' : rest === 2 ? 'md:col-span-2' : 'md:col-span-3'} aria-hidden>
                <div className="dn-tile h-full min-h-[170px] bg-ink">
                  <Photo demo="hands-team" alt="" sizes="(min-width: 768px) 25vw, 50vw" className="ken-burns" />
                </div>
              </li>
            )}
          </ul>
        </div>
      </section>
    )
  }

  // Vida en MSA (cultura)
  if (page === 'cultura-msa') {
    const tones = ['bg-surface text-ink', 'bg-pop text-ink', 'dn-dark bg-ink text-white', 'bg-surface text-ink', 'dn-dark bg-gradient-to-br from-[#1f3a9e] to-[#2c4fbf] text-white']
    const tile = (i: number) => {
      const it = items[i]
      if (!it) return null
      const dark = tones[i % tones.length].includes('dn-dark')
      return (
        <div {...reveal('up', i, 70)} className={i === 4 ? 'sm:col-span-2' : ''}>
          <div className={`dn-tile flex h-full min-h-[220px] flex-col p-6 sm:p-7 ${mist && !dark && i % 5 !== 1 ? 'bg-white text-ink' : tones[i % tones.length]}`}>
            <span className={`grid size-11 place-items-center rounded-[14px] ${dark ? 'bg-pop text-ink' : i % 5 === 1 ? 'bg-ink text-pop' : 'bg-pop text-ink'}`}>
              <Icon name={it.icon ?? 'shield'} className="size-5" />
            </span>
            <h3 className="mt-auto pt-8 font-display text-3xl leading-[0.95] font-bold uppercase">{it.title}</h3>
            {it.text && <p className={`mt-3 text-sm leading-relaxed ${dark ? 'text-white/75' : 'opacity-75'}`}>{it.text}</p>}
          </div>
        </div>
      )
    }
    return (
      <section className={`py-20 sm:py-28 ${mist ? 'bg-surface' : ''}`}>
        <div className="container-site">
          {head}
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div {...reveal('zoom')} className="sm:col-span-2 lg:row-span-2">
              <div className="dn-tile h-full min-h-[300px] bg-ink">
                <Photo demo="team-workshop" sizes="(min-width: 1024px) 50vw, 100vw" className="ken-burns" />
              </div>
            </div>
            {tile(0)}
            {tile(1)}
            {tile(2)}
            {tile(3)}
            {tile(4)}
            {items.length >= 5 && (
              <div {...reveal('zoom', 5)} className="sm:col-span-2">
                <div className="dn-tile h-full min-h-[220px] bg-ink">
                  <Photo demo="seminar" sizes="(min-width: 1024px) 50vw, 100vw" className="parallax" />
                </div>
              </div>
            )}
            {items.slice(5).map((_, k) => tile(k + 5))}
          </div>
        </div>
      </section>
    )
  }

  // Sectores (con fotos de industria)
  return (
    <section className={`py-20 sm:py-28 ${mist ? 'bg-surface' : ''}`}>
      <div className="container-site">
        {head}
        <ul className="grid grid-flow-dense auto-rows-[170px] grid-cols-2 gap-3 sm:auto-rows-[210px] md:grid-cols-4 lg:auto-rows-[230px]">
          {items.map((it, i) => {
            const span = sectorSpans[i % sectorSpans.length]
            const wide = span.includes('col-span-2')
            return (
              <li key={it.id ?? i} {...reveal('up', i, 70)} className={span}>
                <div className="group dn-tile flex h-full flex-col bg-ink text-white">
                  <div className="dn-zoom absolute inset-0 -z-10">
                    <Photo demo={sectorPhotos[i % sectorPhotos.length]} sizes={wide ? '(min-width: 768px) 50vw, 100vw' : '(min-width: 768px) 25vw, 50vw'} />
                  </div>
                  <div aria-hidden className="dn-shade absolute inset-0 -z-10" />
                  <span className="m-4 grid size-10 place-items-center rounded-xl bg-pop text-ink sm:m-5">
                    <Icon name={it.icon ?? 'globe'} className="size-5" />
                  </span>
                  <div className="mt-auto p-4 sm:p-5">
                    <h3 className={`${heading} ${i === 0 ? 'text-4xl sm:text-5xl' : 'text-2xl sm:text-3xl'}`}>{it.title}</h3>
                    {it.text &&
                      (wide ? (
                        <p className="mt-2 hidden max-w-md text-sm leading-relaxed text-white/80 sm:block">{it.text}</p>
                      ) : (
                        <p className="mt-2 hidden max-h-0 overflow-hidden text-sm leading-relaxed text-white/80 opacity-0 transition-all duration-500 group-hover:max-h-24 group-hover:opacity-100 sm:block">
                          {it.text}
                        </p>
                      ))}
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

/* ─────────────────────────── Línea de tiempo ─────────────────────────── */

export function DinamicaTimeline({ block, site }: OverrideProps<'timeline'>) {
  const items = block.items ?? []
  if (!items.length) return null
  const c = copyFor(site.locale).timeline
  const steps = items.every((i) => /^\d+$/.test((i.year ?? '').trim()))

  // "Cómo trabajamos": paso a paso horizontal con barra de progreso.
  if (steps) {
    return (
      <section className="py-20 sm:py-28">
        <div className="container-site">
          <SectionHead eyebrow={block.eyebrow} title={block.title} />
          <div {...reveal('fade')} className="relative">
            <div aria-hidden className="absolute top-[7px] right-0 left-0 hidden h-[3px] overflow-hidden rounded-full bg-line lg:block">
              <span className="grow-x dn-slow block h-full w-full bg-gradient-to-r from-accent via-accent to-pop" />
            </div>
            <ol className="relative grid gap-3 md:grid-cols-2 lg:grid-cols-4">
              {items.map((it, i) => (
                <li key={it.id ?? i} {...reveal('up', i, 140)} className="flex flex-col">
                  <p className="relative z-10 mb-5 flex items-center gap-3 self-start bg-white pr-4 text-xs font-semibold tracking-[0.14em] text-muted uppercase">
                    <span className="relative grid size-[17px] place-items-center rounded-full bg-white ring-[3px] ring-accent">
                      <span className="size-[7px] rounded-full bg-accent" />
                    </span>
                    {c.step} {it.year}
                  </p>
                  <div className="group dn-tile dn-lift flex flex-1 flex-col bg-surface p-6 text-ink hover:bg-ink hover:text-white sm:p-7">
                    <span className="font-display text-7xl leading-none font-bold text-accent transition group-hover:text-pop">{it.year}</span>
                    <h3 className="mt-8 font-display text-3xl leading-none font-bold uppercase">{it.title}</h3>
                    {it.text && <p className="mt-3 text-sm leading-relaxed opacity-75">{it.text}</p>}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    )
  }

  // "Trayectoria": hitos con etiqueta condensada grande.
  return (
    <section className="dn-grad-soft on-dark relative overflow-hidden py-20 text-white sm:py-28">
      <div aria-hidden className="dn-orbits" />
      <div className="container-site relative">
        <SectionHead eyebrow={block.eyebrow} title={block.title} dark />
        <ol className="border-t border-white/10">
          {items.map((it, i) => {
            const last = i === items.length - 1
            return (
              <li key={it.id ?? i} {...reveal('up', i, 90)} className="group border-b border-white/10">
                <div className="grid gap-3 py-7 sm:py-9 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:gap-12">
                  <p
                    className={`font-display text-[clamp(2.8rem,6.8vw,6.5rem)] leading-[0.85] font-bold break-words uppercase transition duration-500 ${
                      last ? 'text-white/25 group-hover:text-white/60' : 'text-white group-hover:text-pop'
                    }`}
                  >
                    {it.year}
                  </p>
                  <div className="flex gap-5">
                    <span className="font-display text-lg font-bold text-pop">{pad(i + 1)}</span>
                    <div>
                      <h3 className="font-display text-3xl leading-none font-bold uppercase">
                        {it.title}
                        {last && <span className="dn-chip ml-3 align-middle !text-[0.65rem]">{c.next}</span>}
                      </h3>
                      {it.text && <p className="mt-3 max-w-md leading-relaxed text-white/70">{it.text}</p>}
                    </div>
                  </div>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}

/* ─────────────────────────── Equipo ─────────────────────────── */

export async function DinamicaTeam({ block, site }: OverrideProps<'teamGrid'>) {
  const team = (await getTeam(site.locale, 4)).slice(0, 4)
  const c = copyFor(site.locale).team
  return (
    <section className="py-20 sm:py-28">
      <div className="container-site grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div className="relative mx-auto grid w-full max-w-[30rem] grid-cols-2 gap-5 py-6 sm:gap-7">
          <div aria-hidden className="absolute top-1/2 left-1/2 z-20 grid size-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-pop text-ink ring-8 ring-white sm:size-24">
            <Icon name="talent" className="size-9" />
          </div>
          {team.map((p, i) => (
            <div key={p.id} {...reveal('zoom', i, 90)} className="relative">
              <div className="group relative aspect-square overflow-hidden rounded-full bg-surface ring-1 ring-line">
                {hasPhoto(p.photo, photoForPerson(p.name)) ? (
                  <div className="dn-zoom absolute inset-0">
                    <Photo media={p.photo} demo={photoForPerson(p.name)} size="portrait" sizes="240px" />
                  </div>
                ) : (
                  <span className="grid size-full place-items-center font-display text-5xl font-bold text-ink">{initials(p.name)}</span>
                )}
              </div>
              <span
                className={`absolute left-1/2 z-10 max-w-[92%] -translate-x-1/2 truncate rounded-full bg-ink px-3 py-1 text-[0.7rem] font-semibold whitespace-nowrap text-white shadow-lg ${
                  i < 2 ? '-top-2' : '-bottom-2'
                }`}
              >
                {p.name}
              </span>
            </div>
          ))}
        </div>
        <div>
          {block.eyebrow && <p className="dn-eyebrow mb-5 text-muted">{block.eyebrow}</p>}
          <h2 className={`${heading} text-[2.6rem] text-ink sm:text-6xl`}>
            <Highlight text={block.title} />
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted">{block.intro || site.dict.team.intro}</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {team.map((p) => (
              <li key={p.id} className="dn-chip is-line">
                {p.role}
              </li>
            ))}
          </ul>
          <Link
            href={href(site.locale, 'equipo')}
            className="group mt-9 inline-flex items-center gap-5 rounded-2xl bg-ink py-2 pr-2 pl-6 font-semibold text-white transition hover:bg-black"
          >
            {c.meet}
            <ArrowBox tone="pop" size="md" />
          </Link>
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────── Testimonios ─────────────────────────── */

export async function DinamicaTestimonials({ block, site }: OverrideProps<'testimonials'>) {
  const chosen = (block.items ?? []).filter((t) => typeof t === 'object')
  const items = (chosen.length ? chosen : await getTestimonials(site.locale)).filter((t) => typeof t === 'object')
  if (!items.length) return null
  const c = copyFor(site.locale).testimonials
  return (
    <section className={`py-20 sm:py-28 ${block.theme === 'mist' ? 'bg-surface' : ''}`}>
      <div className="container-site">
        <SectionHead eyebrow={block.eyebrow} title={block.title} center />
        <div {...reveal('up')}>
          <DinamicaTestimonialsCarousel
            labels={c}
            items={items.map((t) => ({ id: t.id, quote: t.quote, author: t.author, company: t.company, position: t.position }))}
          />
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────── Blog ─────────────────────────── */

export function postInfo(post: Post, site: Site) {
  const date = post.publishedAt
    ? new Intl.DateTimeFormat(site.locale, { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(post.publishedAt))
    : null
  const category = site.dict.blog.categories[post.category as keyof Dictionary['blog']['categories']]
  return { date, category, href: href(site.locale, 'blog', post.slug ?? '') }
}

/** Publicación destacada: foto a sangre con titular condensado. */
export function PostFeature({ post, site, index = 0, priority = false }: { post: Post; site: Site; index?: number; priority?: boolean }) {
  const p = postInfo(post, site)
  const c = copyFor(site.locale).posts
  return (
    <Link href={p.href} className="group dn-tile dn-lift flex h-full min-h-[420px] flex-col bg-ink text-white sm:min-h-[480px]">
      <div className="dn-zoom absolute inset-0 -z-10">
        <Photo media={post.cover} demo={photoForPost(post.slug, index)} size="wide" priority={priority} sizes="(min-width: 1024px) 60vw, 100vw" />
      </div>
      <div aria-hidden className="dn-shade absolute inset-0 -z-10" />
      <div className="flex flex-wrap items-center gap-2 p-5 sm:p-7">
        <span className="dn-chip">{c.featured}</span>
        {p.category && <span className="dn-chip is-glass">{p.category}</span>}
      </div>
      <div className="mt-auto p-5 sm:p-8">
        {p.date && <p className="text-sm text-white/70">{p.date}</p>}
        <h3 className={`${heading} mt-3 max-w-2xl text-[2.2rem] sm:text-5xl`}>{post.title}</h3>
        {post.excerpt && <p className="mt-4 line-clamp-2 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base">{post.excerpt}</p>}
        <span className="mt-6 inline-flex items-center gap-4 font-semibold text-pop">
          {c.read}
          <ArrowBox tone="glass" size="sm" />
        </span>
      </div>
    </Link>
  )
}

/** Fila compacta: miniatura + titular. */
export function PostRow({ post, site, index = 0 }: { post: Post; site: Site; index?: number }) {
  const p = postInfo(post, site)
  return (
    <Link href={p.href} className="group dn-tile dn-lift grid h-full grid-cols-[110px_1fr] gap-4 bg-surface p-3 sm:grid-cols-[150px_1fr]">
      <div className="dn-zoom relative min-h-[110px] overflow-hidden rounded-[16px] bg-accent-soft">
        <Photo media={post.cover} demo={photoForPost(post.slug, index)} size="card" sizes="160px" />
      </div>
      <div className="flex flex-col py-1 pr-2">
        <p className="flex flex-wrap items-center gap-2 text-xs text-muted">
          {p.category && <span className="dn-chip !py-0.5 !text-[0.65rem]">{p.category}</span>}
          {p.date}
        </p>
        <h3 className="mt-3 font-display text-xl leading-[1.02] font-bold text-ink uppercase sm:text-2xl">{post.title}</h3>
        <Icon name="arrowUpRight" className="mt-auto size-5 self-end text-ink transition group-hover:rotate-45" />
      </div>
    </Link>
  )
}

/** Tarjeta de publicación con foto. */
export function PostCard({ post, site, index = 0 }: { post: Post; site: Site; index?: number }) {
  const p = postInfo(post, site)
  return (
    <Link href={p.href} className="group dn-tile dn-lift flex h-full flex-col bg-surface p-3">
      <div className="dn-zoom relative aspect-[16/10] overflow-hidden rounded-[16px] bg-accent-soft">
        <Photo media={post.cover} demo={photoForPost(post.slug, index)} size="card" sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
        {p.category && <span className="dn-chip absolute top-3 left-3">{p.category}</span>}
      </div>
      <div className="flex flex-1 flex-col p-3 pt-5 sm:p-4">
        {p.date && <p className="text-xs text-muted">{p.date}</p>}
        <h3 className="mt-2 font-display text-[1.6rem] leading-[1.02] font-bold text-ink uppercase">{post.title}</h3>
        {post.excerpt && <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted">{post.excerpt}</p>}
        <span className="mt-auto flex justify-end pt-5">
          <ArrowBox tone="line" size="sm" className="text-ink" />
        </span>
      </div>
    </Link>
  )
}

export async function DinamicaPosts({ block, site }: OverrideProps<'latestPosts'>) {
  const posts = await getPosts(site.locale, { category: block.category ?? 'all', limit: block.limit ?? 3 })
  if (!posts.length) return null
  const [first, ...rest] = posts
  const side = rest.slice(0, 2)
  const below = rest.slice(2)
  const mist = block.theme === 'mist'
  return (
    <section className={`py-20 sm:py-28 ${mist ? 'bg-surface' : ''}`}>
      <div className="container-site">
        <SectionHead eyebrow={block.eyebrow} title={block.title} action={<MoreLink href={href(site.locale, 'blog')} label={site.dict.common.viewAll} />} />
        <div className="grid gap-3 lg:grid-cols-12">
          <div {...reveal('up')} className={side.length ? 'lg:col-span-7' : 'lg:col-span-12'}>
            <PostFeature post={first} site={site} />
          </div>
          {side.length > 0 && (
            <div className="grid gap-3 lg:col-span-5">
              {side.map((p, i) => (
                <div key={p.id} {...reveal('up', i + 1)}>
                  <PostRow post={p} site={site} index={i + 1} />
                </div>
              ))}
            </div>
          )}
          {below.length > 0 && (
            <div className="grid gap-3 sm:grid-cols-2 lg:col-span-12 lg:grid-cols-3">
              {below.map((p, i) => (
                <div key={p.id} {...reveal('up', i)}>
                  <PostCard post={p} site={site} index={i + 3} />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────── Preguntas frecuentes ─────────────────────────── */

export function FaqTiles({
  items,
  onWhite = false,
  openFirst = true,
}: {
  items: { id?: string | null; question: string; answer: string }[]
  onWhite?: boolean
  openFirst?: boolean
}) {
  return (
    <div className="space-y-2.5">
      {items.map((item, i) => (
        <details key={item.id ?? i} {...reveal('up', i, 50)} open={i === 0 && openFirst} className={`dn-faq group rounded-[22px] transition ${onWhite ? 'bg-white' : 'bg-surface'}`}>
          <summary className="flex cursor-pointer list-none items-center gap-4 px-5 py-5 sm:gap-6 sm:px-7">
            <span className="font-display text-lg font-bold text-accent tabular-nums">{pad(i + 1)}</span>
            <span className="flex-1 text-base leading-snug font-semibold text-ink sm:text-lg">{item.question}</span>
            <span className="dn-faq-icon grid size-10 shrink-0 place-items-center rounded-xl bg-pop text-ink transition duration-300">
              <Icon name="plus" className="size-4" strokeWidth={2.2} />
            </span>
          </summary>
          <p className="dn-faq-a px-5 pb-6 leading-relaxed text-muted sm:pr-24 sm:pl-[4.25rem]">{item.answer}</p>
        </details>
      ))}
    </div>
  )
}

export function DinamicaFaq({ block, site }: OverrideProps<'faq'>) {
  if (!block.items?.length) return null
  const mist = block.theme === 'mist'
  const c = copyFor(site.locale).faq
  const wa = whatsappHref(site.settings.whatsappNumber, site.whatsappMessage)
  return (
    <section className={`py-20 sm:py-28 ${mist ? 'bg-surface' : ''}`}>
      <div className="container-site grid gap-3 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div {...reveal('up')} className="lg:sticky lg:top-28">
            <div className="dn-tile dn-grad on-dark flex flex-col p-7 text-white sm:p-9">
              {block.eyebrow && <p className="dn-eyebrow mb-5 text-white/70">{block.eyebrow}</p>}
              <h2 className={`${heading} text-5xl sm:text-6xl`}>
                <Highlight text={block.title} dark />
              </h2>
              <div className="mt-12 border-t border-white/15 pt-6">
                <p className="font-display text-2xl font-bold uppercase">{c.more}</p>
                <p className="mt-2 text-sm leading-relaxed text-white/70">{c.moreText}</p>
                {wa && (
                  <ButtonLink
                    link={{ href: wa, external: true, kind: 'whatsapp' }}
                    label={site.dict.common.writeWhatsApp}
                    variant="glass"
                    className="mt-6"
                  />
                )}
              </div>
            </div>
          </div>
        </div>
        <div className="lg:col-span-8">
          <FaqTiles items={block.items} onWhite={mist} />
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────── Herramientas ─────────────────────────── */

/** Lista de próximos vencimientos en mosaico oscuro. */
export function DeadlinesTile({ site, count = 5, className = '' }: { site: Site; count?: number; className?: string }) {
  const t = site.dict.tools
  const c = copyFor(site.locale)
  const items = deadlineItems(site, count)
  const fiscal = (site.settings.departments ?? []).find((d) => d.icon === 'tax')
  const booking = bookingLink(site.settings, site.locale, fiscal?.bookingUrl)
  return (
    <div className={`dn-tile dn-glass flex h-full flex-col p-5 text-white sm:p-7 ${className}`}>
      <div className="flex items-center justify-between gap-4">
        <p className="font-display text-3xl leading-none font-bold uppercase">{t.calendarTitle}</p>
        <span className="dn-chip is-glass">
          <span className="soft-pulse size-2 rounded-full bg-[#4ade80]" aria-hidden />
          {c.live}
        </span>
      </div>
      <ol className="mt-6 space-y-2">
        {items.map((d, i) => {
          const first = i === 0
          return (
            <li
              key={d.key}
              {...reveal('left', i, 70)}
              className={`flex items-center gap-4 rounded-[16px] p-3 ${first ? 'bg-pop text-ink' : 'bg-white/[0.05] ring-1 ring-white/10'}`}
            >
              <time
                dateTime={d.date}
                className={`grid w-14 shrink-0 place-items-center rounded-[12px] py-2 text-center ${first ? 'bg-ink text-pop' : 'bg-white/10'}`}
              >
                <span className="font-display text-2xl leading-none font-bold tabular-nums">{d.day}</span>
                <span className="mt-1 text-[0.62rem] font-semibold tracking-wide uppercase opacity-80">{d.month}</span>
              </time>
              <span className="min-w-0 flex-1">
                <span className="block text-sm leading-snug font-semibold">{d.title}</span>
                <span className={`mt-1 block text-xs ${first ? 'text-ink/70' : 'text-white/55'}`}>{d.areaLabel}</span>
              </span>
              <span className={`shrink-0 text-right text-xs font-semibold ${first ? '' : d.urgent ? 'text-pop' : 'text-white/60'}`}>{d.left}</span>
            </li>
          )
        })}
      </ol>
      <p className="mt-5 text-xs leading-relaxed text-white/55">{t.calendarNote}</p>
      <SmartLink link={booking} track="booking-tools" className="group mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-pop">
        {c.tools.contactFiscal}
        <Icon name="arrowUpRight" className="size-4 transition group-hover:rotate-45" />
      </SmartLink>
    </div>
  )
}

export function DinamicaTools({ block, site }: OverrideProps<'tools'>) {
  const show = block.show?.length ? block.show : ['calendar', 'itbms', 'xiii']
  const c = copyFor(site.locale)
  const cal = show.includes('calendar')
  const itbms = show.includes('itbms')
  const xiii = show.includes('xiii')
  const t = site.dict.tools
  const contact = { href: href(site.locale, 'contacto') }
  return (
    <section id="herramientas" className="dn-grad-soft on-dark relative overflow-hidden py-20 text-white sm:py-28">
      <div aria-hidden className="dn-orbits" />
      <div className="container-site relative">
        <SectionHead eyebrow={block.eyebrow} title={block.title} intro={block.intro} dark />
        <div className="grid gap-3 lg:grid-cols-12">
          {cal && (
            <div {...reveal('up', 0)} className={`lg:col-span-5 ${itbms || xiii ? 'lg:row-span-2' : ''}`}>
              <DeadlinesTile site={site} />
            </div>
          )}
          {itbms && (
            <div {...reveal('up', 1)} className={cal ? 'lg:col-span-7' : 'lg:col-span-8'}>
              <ItbmsTile t={t} locale={site.locale} rateLabel={c.tools.rate} />
            </div>
          )}
          {xiii && (
            <div {...reveal('up', 2)} className={cal ? 'lg:col-span-4' : 'lg:col-span-4'}>
              <XiiiTile t={t} locale={site.locale} installmentsLabel={c.tools.installments} />
            </div>
          )}
          <div {...reveal('up', 3)} className={cal ? 'lg:col-span-3' : 'lg:col-span-12'}>
            <OfficeTile t={t} locale={site.locale} title={c.tools.office} hours={site.settings.hours} link={contact} linkLabel={site.dict.nav.contact} />
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────── Galería ─────────────────────────── */

const gallerySpans = ['col-span-2 row-span-2', '', 'row-span-2', '', 'col-span-2', 'col-span-2']
// Fotos de ejemplo por página, para no repetir las de la portada y otros bloques.
const galleryDemos: Record<string, DemoPhotoKey[]> = {
  nosotros: ['team-laptop', 'office-open', 'team-lounge', 'hero-boardroom', 'team-event', 'office-corridor'],
  'cultura-msa': ['team-dinner', 'conference', 'team-lounge', 'team-event', 'hands-team', 'team-laptop'],
}

export function DinamicaGallery({ block, site, page }: OverrideProps<'gallery'>) {
  const images = (block.images ?? []).filter(hasMedia)
  const tiles: { media?: (typeof images)[number]; demo?: DemoPhotoKey }[] = images.length
    ? images.map((m) => ({ media: m }))
    : (galleryDemos[page] ?? photoSets.culture.slice(0, 6)).map((demo) => ({ demo }))
  const link = resolveLink(block.link, linkCtx(site))
  const shown = link ? tiles.slice(0, Math.max(1, tiles.length - 1)) : tiles
  const mist = block.theme === 'mist'
  return (
    <section className={`py-20 sm:py-28 ${mist ? 'bg-surface' : ''}`}>
      <div className="container-site">
        <SectionHead eyebrow={block.eyebrow} title={block.title} intro={block.intro} />
        <div className="grid grid-flow-dense auto-rows-[150px] grid-cols-2 gap-3 sm:auto-rows-[200px] md:grid-cols-4 lg:auto-rows-[220px]">
          {shown.map((t, i) => (
            <div key={i} {...reveal('zoom', i, 70)} className={gallerySpans[i % gallerySpans.length]}>
              <div className="group dn-tile h-full bg-surface">
                <div className="dn-zoom absolute inset-0">
                  {t.media ? (
                    <MediaImage media={t.media} size="card" sizes="(min-width: 768px) 50vw, 100vw" />
                  ) : (
                    <Photo demo={t.demo} sizes="(min-width: 768px) 50vw, 100vw" />
                  )}
                </div>
              </div>
            </div>
          ))}
          {link && (
            <div {...reveal('zoom', shown.length, 70)} className={gallerySpans[shown.length % gallerySpans.length] || 'col-span-2'}>
              <PopEndTile
                link={link}
                label={link.label || (link.kind === 'booking' ? site.dict.nav.book : link.kind === 'whatsapp' ? site.dict.common.writeWhatsApp : site.dict.common.learnMore)}
                caption={block.eyebrow ?? undefined}
              />
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────── Cierre (CTA) ─────────────────────────── */

export function ClosingPanel({
  site,
  title,
  text,
  primary,
  secondary,
}: {
  site: Site
  title: string
  text?: string | null
  primary: ResolvedLink & { label?: string | null }
  secondary?: (ResolvedLink & { label?: string | null }) | null
}) {
  return (
    <section className="py-16 sm:py-24">
      <div className="container-site">
        <div {...reveal('up')}>
          <div className="dn-tile dn-grad on-dark p-3 text-white sm:p-4">
            <div aria-hidden className="dn-orbits" />
            <div className="relative grid gap-3 lg:grid-cols-[1.45fr_1fr]">
              <div className="flex flex-col px-4 py-9 sm:px-8 sm:py-12 lg:py-14 lg:pl-10">
                <OfficeChip t={site.dict.tools} locale={site.locale} />
                <h2 className={`${heading} mt-7 text-[3.1rem] sm:text-7xl lg:text-[5.2rem]`}>
                  <Highlight text={title} dark />
                </h2>
                {text && <p className="mt-6 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">{text}</p>}
                <div className="mt-auto grid gap-3 pt-10 sm:grid-cols-2">
                  <SmartLink
                    link={primary}
                    track={primary.kind}
                    className="group flex items-center justify-between gap-4 rounded-[18px] bg-pop p-3 pl-5 text-ink transition hover:brightness-95"
                  >
                    <span className="font-display text-xl leading-none font-bold uppercase sm:text-2xl">{primary.label || site.dict.nav.book}</span>
                    <ArrowBox tone="ink" size="md" />
                  </SmartLink>
                  {secondary && (
                    <SmartLink
                      link={secondary}
                      track={secondary.kind}
                      className="group flex items-center justify-between gap-4 rounded-[18px] bg-white/[0.07] p-3 pl-5 ring-1 ring-white/15 transition hover:bg-white/[0.12]"
                    >
                      <span className="flex items-center gap-3 font-semibold">
                        {secondary.kind === 'whatsapp' && <Icon name="whatsapp" className="size-5 text-pop" />}
                        {secondary.label || site.dict.common.writeWhatsApp}
                      </span>
                      <span className="grid size-12 place-items-center">
                        <Icon name="arrowUpRight" className="size-5 transition group-hover:rotate-45" />
                      </span>
                    </SmartLink>
                  )}
                </div>
              </div>
              <div className="dn-tile min-h-[260px] bg-ink sm:min-h-[340px]">
                <Photo demo="client-tablet" sizes="(min-width: 1024px) 40vw, 100vw" className="ken-burns" />
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#060d2e]/70 via-transparent to-transparent" />
                {site.settings.phones?.[0] && (
                  <a
                    href={`tel:${site.settings.phones[0].number.replace(/[^\d+]/g, '')}`}
                    className="dn-chip is-glass absolute bottom-4 left-4 !py-2 !text-sm"
                  >
                    <Icon name="phone" className="size-4 text-pop" />
                    {site.settings.phones[0].number}
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function DinamicaCta({ block, site }: OverrideProps<'cta'>) {
  const ctx = linkCtx(site)
  const primary = resolveLink(block.primary, ctx) ?? bookingLink(site.settings, site.locale)
  const secondary = resolveLink(block.secondary, ctx)
  return <ClosingPanel site={site} title={block.title} text={block.text} primary={primary} secondary={secondary} />
}
