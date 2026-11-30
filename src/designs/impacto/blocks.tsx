// Bloques del builder con la identidad de A · Impacto. Cada bloque tiene una sola idea fuerte:
// portada con foto cortada en diagonal, mosaicos tipo publicación, cifras gigantes sobre azul,
// pasos en escalera, pósters de alerta fiscal, citas en póster, feed de Instagram y cierre diagonal.
import Link from 'next/link'
import { href } from '@/i18n/config'
import { resolveLink, whatsappHref } from '@/lib/links'
import { getPosts, getServices, getTeam, getTestimonials } from '@/lib/payload'
import { Icon } from '@/components/Icon'
import { Logo } from '@/components/Logo'
import { hasMedia } from '@/components/Media'
import { Photo } from '@/components/Photo'
import { RichText } from '@/components/RichText'
import { CountUp } from '@/components/motion/CountUp'
import { reveal } from '@/components/motion/reveal'
import { deadlineItems } from '@/components/live/deadlines'
import { industryPhoto, pagePhoto, photoSets, type DemoPhotoKey } from '@/lib/demo-photos'
import type { OverrideProps } from '../types'
import { ImpactoCalc } from './Calc'
import {
  AlertPoster,
  AllServicesTile,
  ClientMark,
  DepartmentTiles,
  DiagonalCta,
  FaqList,
  MarqueeBand,
  PageHero,
  PostTile,
  ServiceTile,
  TeamTile,
  linkCtx,
} from './cards'
import { copyFor } from './copy'
import { ArrowLink, Band, Btn, Dots, Heading, Hl, Label, Slice, Words, isDark, pad2, toneFrom, type Tone } from './ui'

/* ═════════════════════════════ Portada ═════════════════════════════ */

export function ImpactoHero({ block, site, first, breadcrumbs, page }: OverrideProps<'hero'>) {
  const ctx = linkCtx(site)
  const primary = resolveLink(block.primary, ctx)
  const secondary = resolveLink(block.secondary, ctx)
  const demo: DemoPhotoKey = pagePhoto[page] ?? 'hero-team'
  const actions = (primary || secondary) && (
    <div className="flex flex-wrap items-center gap-3">
      {primary && <Btn link={primary} label={primary.label || site.dict.nav.book} />}
      {secondary && <Btn link={secondary} label={secondary.label || site.dict.common.learnMore} variant="ghost" />}
    </div>
  )

  if (block.size === 'compact') {
    return (
      <PageHero crumbs={breadcrumbs} eyebrow={block.eyebrow} title={block.title} intro={block.subtitle} media={block.image} demo={demo} priority={first}>
        {actions}
      </PageHero>
    )
  }

  const c = copyFor(site.locale)
  const next = deadlineItems(site, 1)[0]
  const alertLabel = next ? (next.area === 'laboral' ? c.laborAlert : c.fiscalAlert) : null

  return (
    <section className="imp-hero on-dark relative isolate flex flex-col overflow-clip bg-ink text-white lg:min-h-[max(720px,100svh)]">
      <Dots className="imp-fade-dots top-16 -left-16 h-80 w-80 text-[#1aa3ff]/35" />

      <div className="container-site relative flex flex-1 flex-col justify-center pt-28 pb-10 sm:pt-36 lg:pt-32 lg:pb-16">
        <div className="max-w-[44rem] lg:max-w-[min(46rem,44vw)]">
          {block.eyebrow && (
            <div className="imp-rise mb-7">
              <Label dark>{block.eyebrow}</Label>
            </div>
          )}
          <h1 className="imp-h1 words-in text-[2.45rem] sm:text-[4.1rem] lg:text-[length:min(4.9vw,4.75rem)]">
            <Words text={block.title} />
          </h1>
          {block.subtitle && (
            <p className="imp-rise mt-7 max-w-lg text-base leading-relaxed text-white/75 sm:text-lg" style={{ '--d': '0.45s' } as React.CSSProperties}>
              {block.subtitle}
            </p>
          )}
          {actions && (
            <div className="imp-rise mt-9" style={{ '--d': '0.55s' } as React.CSSProperties}>
              {actions}
            </div>
          )}
          {next && (
            <p
              className="imp-rise mt-8 flex max-w-sm items-start gap-3 border-l-2 border-[#1aa3ff] bg-white/[0.06] px-4 py-3 lg:hidden"
              style={{ '--d': '0.65s' } as React.CSSProperties}
            >
              <span className="soft-pulse mt-1 size-2 shrink-0 rounded-full bg-[#1aa3ff]" aria-hidden />
              <span>
                <span className="block text-[0.6rem] font-black tracking-[0.18em] text-[#1aa3ff] uppercase">
                  {alertLabel} · <time dateTime={next.date}>{next.full}</time>
                </span>
                <span className="mt-1 block text-[0.82rem] leading-snug font-semibold text-white/90">{next.title}</span>
              </span>
            </p>
          )}
        </div>
      </div>

      <Slice
        media={block.image}
        demo={demo}
        priority={first}
        sizes="(min-width: 1024px) 48vw, 100vw"
        wipe
        className="relative h-60 sm:h-80 lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[48%]"
        photoClassName="ken-burns"
      />

      <span aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-ink/70 to-transparent" />

      {next && (
        <aside
          aria-label={c.nextDeadline}
          className="imp-rise absolute bottom-32 left-[calc(52%+4.5rem)] hidden w-[19.5rem] bg-white text-ink shadow-[0_30px_60px_-25px_rgba(3,8,35,0.7)] lg:block"
          style={{ '--d': '0.9s' } as React.CSSProperties}
        >
          <span aria-hidden className="block h-1 bg-accent" />
          <div className="flex gap-4 p-4">
            <time dateTime={next.date} className="grid w-16 shrink-0 place-items-center bg-accent py-2.5 text-white">
              <span className="imp-display text-[1.9rem] leading-none">{next.day}</span>
              <span className="mt-1 text-[0.6rem] font-extrabold tracking-[0.14em] uppercase">{next.month}</span>
            </time>
            <div className="min-w-0">
              <p className="flex items-center gap-2 text-[0.58rem] font-black tracking-[0.2em] text-accent uppercase">
                <span className="soft-pulse size-1.5 rounded-full bg-accent" aria-hidden />
                {alertLabel}
              </p>
              <p className="mt-1.5 text-[0.8rem] leading-snug font-bold">{next.title}</p>
              <p className="mt-1 text-[0.62rem] font-bold tracking-[0.12em] text-muted uppercase">{next.left}</p>
            </div>
          </div>
        </aside>
      )}

      <nav aria-label={site.dict.common.serviceAreas} className="imp-hero-strip relative border-t border-white/10 bg-ink/85 backdrop-blur-md">
        <ul className="imp-scroll-x container-site flex overflow-x-auto lg:grid lg:grid-cols-7 lg:overflow-visible">
          {site.serviceLinks.map((s, i) => (
            <li key={s.href} className="shrink-0 border-white/10 lg:border-l lg:last:border-r">
              <Link
                href={s.href}
                className="relative flex h-full items-center gap-2.5 py-4 pr-6 text-[0.62rem] leading-snug font-extrabold tracking-[0.13em] whitespace-nowrap text-white/75 uppercase transition hover:text-white lg:items-start lg:px-4 lg:py-5 lg:whitespace-normal"
              >
                <span className="text-[#1aa3ff]">{pad2(i + 1)}</span>
                {s.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  )
}

/* ═════════════════════════════ Destacados ═════════════════════════════ */

export function ImpactoHighlights({ block, site }: OverrideProps<'highlights'>) {
  const items = block.items ?? []
  if (!items.length) return null
  const ctx = linkCtx(site)
  let plain = 0
  return (
    <Band tone="white" pad="py-14 sm:py-20">
      <div className="container-site grid gap-2 md:grid-cols-3 md:gap-0">
        {items.map((item, i) => {
          const link = resolveLink(item.link, ctx)
          const tone: Tone = item.accent ? 'blue' : plain++ % 2 === 0 ? 'mist' : 'royal'
          const dark = isDark(tone)
          const cls = `group relative isolate flex min-h-[280px] flex-col overflow-hidden p-7 transition-colors duration-300 sm:p-9 md:min-h-[340px] ${
            tone === 'blue'
              ? 'imp-dark imp-on-blue on-dark bg-accent text-white hover:bg-[#1a4fe0]'
              : tone === 'royal'
                ? 'imp-dark on-dark bg-[#0a1a6e] text-white hover:bg-[#0d2082]'
                : 'bg-[#f1f4fb] text-ink hover:bg-[#e8edf9]'
          }`
          const body = (
            <>
              {dark && <Dots className="top-0 right-0 h-32 w-40 text-white/15 [mask-image:linear-gradient(225deg,#000,transparent_75%)]" />}
              <div className="relative flex items-start justify-between gap-4">
                {item.label && <Label dark={dark}>{item.label}</Label>}
                {link && (
                  <Icon name="arrowUpRight" className="ml-auto size-5 shrink-0 transition duration-300 group-hover:rotate-45" strokeWidth={2} />
                )}
              </div>
              <h2 className="imp-display relative mt-8 text-[1.45rem] leading-[1.02] sm:text-[1.7rem]">{item.title}</h2>
              {hasMedia(item.image) ? (
                <div className="relative mt-8 aspect-[4/3] overflow-hidden">
                  <Photo media={item.image} sizes="(min-width: 768px) 33vw, 100vw" />
                </div>
              ) : (
                item.text && (
                  <p className={`relative mt-auto pt-10 text-sm leading-relaxed ${dark ? 'text-white/80' : 'text-muted'}`}>{item.text}</p>
                )
              )}
            </>
          )
          const anim = reveal('up', i, 90)
          if (!link) {
            return (
              <div key={item.id ?? i} {...anim} className={cls}>
                {body}
              </div>
            )
          }
          return link.external ? (
            <a key={item.id ?? i} {...anim} href={link.href} target="_blank" rel="noopener noreferrer" className={cls}>
              {body}
            </a>
          ) : (
            <Link key={item.id ?? i} {...anim} href={link.href} className={cls}>
              {body}
            </Link>
          )
        })}
      </div>
    </Band>
  )
}

/* ═════════════════════════════ Servicios ═════════════════════════════ */

export async function ImpactoServices({ block, site }: OverrideProps<'servicesGrid'>) {
  const services = await getServices(site.locale, { onlyFeatured: !!block.onlyFeatured })
  const tone = toneFrom(block.theme, 'mist')
  const dark = isDark(tone)
  return (
    <Band tone={tone}>
      <div className="container-site">
        <Heading eyebrow={block.eyebrow} title={block.title} intro={block.intro} dark={dark} />
        {block.variant === 'chips' ? (
          <ul className="flex flex-wrap gap-2">
            {services.map((s) => (
              <li key={s.id}>
                <Link
                  href={href(site.locale, 'servicios', s.slug ?? '')}
                  className="inline-flex items-center gap-2.5 bg-white px-4 py-3 text-[0.68rem] font-extrabold tracking-[0.14em] text-ink uppercase ring-1 ring-ink/10 transition hover:bg-accent hover:text-white"
                >
                  <Icon name={s.icon ?? 'shield'} className="size-4" />
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        ) : services.length ? (
          <div className="grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-4">
            {services.map((s, i) => (
              <div key={s.id} {...reveal('zoom', i, 60)}>
                <ServiceTile service={s} locale={site.locale} index={i} />
              </div>
            ))}
            <div {...reveal('zoom', services.length, 60)}>
              <AllServicesTile label={site.dict.common.allServices} link={href(site.locale, 'servicios')} count={site.serviceLinks.length} />
            </div>
          </div>
        ) : (
          <p className="text-muted">{site.dict.services.empty}</p>
        )}
      </div>
    </Band>
  )
}

/* ═════════════════════════════ Cifras ═════════════════════════════ */

export function ImpactoStats({ block, site }: OverrideProps<'stats'>) {
  const items = block.items ?? []
  if (!items.length) return null
  return (
    <>
      <MarqueeBand items={site.serviceLinks.map((s) => s.label)} />
      <section className="imp-dark imp-on-blue on-dark relative isolate overflow-clip bg-accent py-16 text-white sm:py-24">
        <Dots className="imp-fade-dots -top-24 right-[8%] h-80 w-80 text-white/25" />
        <span aria-hidden className="absolute -bottom-10 left-[30%] h-[140%] w-24 origin-bottom rotate-[24deg] bg-white/[0.06]" />
        <dl className="container-site relative grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4 lg:gap-0">
          {items.map((item, i) => {
            const long = item.value.replace(/\s/g, '').length > 4
            return (
              <div key={item.id ?? i} {...reveal('up', i, 90)} className="flex flex-col justify-end border-white/25 lg:border-l lg:px-8 lg:first:border-l-0 lg:first:pl-0">
                <dt className="order-2 mt-4 max-w-[14rem] text-[0.66rem] leading-snug font-extrabold tracking-[0.18em] text-white/85 uppercase">
                  {item.label}
                </dt>
                <dd
                  className={`imp-display imp-nowrap order-1 leading-[0.85] ${
                    long ? 'text-[2.35rem] sm:text-5xl lg:text-[3.9rem]' : 'text-[3.6rem] sm:text-7xl lg:text-[6.25rem]'
                  }`}
                >
                  <CountUp value={item.value} />
                </dd>
              </div>
            )
          })}
        </dl>
      </section>
    </>
  )
}

/* ═════════════════════════════ Línea de tiempo ═════════════════════════════ */

export function ImpactoTimeline({ block }: OverrideProps<'timeline'>) {
  const items = block.items ?? []
  if (!items.length) return null
  const steps = items.every((it) => /^\d{1,2}$/.test((it.year ?? '').trim()))
  const tone = toneFrom(block.theme, 'white')
  const dark = isDark(tone)

  if (steps) {
    // "Cómo trabajamos": pasos en escalera con conectores diagonales.
    const n = items.length
    return (
      <Band tone={tone}>
        <div className="container-site">
          <Heading eyebrow={block.eyebrow} title={block.title} dark={dark} />
          <ol className="grid gap-12 sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-4 lg:gap-8">
            {items.map((item, i) => (
              <li
                key={item.id ?? i}
                {...reveal('up', i, 120)}
                className="relative lg:[padding-top:calc(var(--rise)*4.5rem)]"
                style={{ ...(reveal('up', i, 120).style ?? {}), '--rise': n - 1 - i } as React.CSSProperties}
              >
                <div className="relative">
                  <span className={`imp-display block text-[4.5rem] leading-none sm:text-[5.5rem] ${i === n - 1 ? 'text-accent' : dark ? 'text-white' : 'text-ink'}`}>
                    {item.year}
                  </span>
                  {i < n - 1 && (
                    <svg
                      aria-hidden
                      className="absolute -top-[1.75rem] right-[-2rem] left-[9.5rem] hidden h-[4.5rem] w-auto overflow-visible lg:block"
                      viewBox="0 0 100 100"
                      preserveAspectRatio="none"
                      style={{ width: 'calc(100% - 7.5rem)' }}
                    >
                      <line className="draw-line" pathLength={1} x1="0" y1="100" x2="100" y2="0" stroke="#1aa3ff" strokeWidth="2" vectorEffect="non-scaling-stroke" />
                    </svg>
                  )}
                </div>
                <span aria-hidden className="mt-5 block h-1 w-12 bg-accent" />
                <h3 className="imp-display mt-5 text-xl sm:text-[1.4rem]">{item.title}</h3>
                {item.text && <p className={`mt-3 text-[0.95rem] leading-relaxed ${dark ? 'text-white/70' : 'text-muted'}`}>{item.text}</p>}
              </li>
            ))}
          </ol>
        </div>
      </Band>
    )
  }

  // "Trayectoria": línea de póster con hitos.
  return (
    <Band tone={tone === 'white' ? 'navy' : tone}>
      <Dots className="imp-fade-dots -top-20 right-0 h-96 w-96 text-[#1aa3ff]/25" />
      <div className="container-site relative">
        <Heading eyebrow={block.eyebrow} title={block.title} dark />
        <ol className="relative grid gap-10 pl-8 lg:grid-cols-5 lg:gap-6 lg:pl-0" {...reveal('fade')}>
          <span aria-hidden className="absolute top-2 bottom-2 left-[5px] w-[3px] bg-accent lg:hidden" />
          <span aria-hidden className="grow-x absolute top-[6.4rem] right-0 left-0 hidden h-[3px] bg-accent lg:block" />
          {items.map((item, i) => (
            <li key={item.id ?? i} className="relative">
              <span aria-hidden className="absolute top-1 -left-8 block h-4 w-3.5 -skew-x-[20deg] bg-[#1aa3ff] lg:hidden" />
              <span className="imp-display hidden text-[5.5rem] leading-none text-white/15 lg:block" aria-hidden>
                {pad2(i + 1)}
              </span>
              <span aria-hidden className="absolute top-[5.85rem] left-0 hidden h-6 w-4 -skew-x-[20deg] bg-[#1aa3ff] lg:block" />
              <p className="text-[0.66rem] font-extrabold tracking-[0.22em] text-[#1aa3ff] uppercase lg:mt-12">{item.year}</p>
              <h3 className="imp-display mt-3 text-xl leading-[1.02] sm:text-[1.35rem]">{item.title}</h3>
              {item.text && <p className="mt-3 text-sm leading-relaxed text-white/70">{item.text}</p>}
            </li>
          ))}
        </ol>
      </div>
    </Band>
  )
}

/* ═════════════════════════════ Agenda por departamento ═════════════════════════════ */

export function ImpactoDepartments({ block, site }: OverrideProps<'departments'>) {
  const tone = block.theme === 'mist' ? 'mist' : 'navy'
  const dark = isDark(tone)
  return (
    <Band tone={tone} id="agendar">
      <Dots className="imp-fade-dots top-10 -right-10 h-72 w-72 text-[#1aa3ff]/25" />
      <div className="container-site relative">
        <Heading eyebrow={block.eyebrow} title={block.title} intro={block.intro} dark={dark} />
        <DepartmentTiles site={site} action={block.action === 'whatsapp' ? 'whatsapp' : 'booking'} />
      </div>
    </Band>
  )
}

/* ═════════════════════════════ Herramientas ═════════════════════════════ */

export function ImpactoTools({ block, site }: OverrideProps<'tools'>) {
  const show = block.show?.length ? block.show : ['calendar', 'itbms', 'xiii']
  const calcs = show.filter((s): s is 'itbms' | 'xiii' => s === 'itbms' || s === 'xiii')
  const withCalendar = show.includes('calendar')
  const items = withCalendar ? deadlineItems(site, 4) : []
  const tone = toneFrom(block.theme, 'mist')
  const dark = isDark(tone)
  const t = site.dict.tools
  return (
    <Band tone={tone} id="herramientas">
      <div className="container-site">
        <Heading eyebrow={block.eyebrow} title={block.title} intro={block.intro} dark={dark} />
        <div className={`grid gap-8 ${withCalendar && calcs.length ? 'lg:grid-cols-12 lg:gap-6' : ''}`}>
          {withCalendar && (
            <div className={calcs.length ? 'lg:col-span-7' : ''}>
              <p className={`mb-4 flex items-center gap-3 text-[0.66rem] font-extrabold tracking-[0.2em] uppercase ${dark ? 'text-white' : 'text-ink'}`}>
                <span className="soft-pulse size-2 rounded-full bg-accent" aria-hidden />
                {t.calendarTitle}
              </p>
              <div className={`grid grid-cols-2 gap-2 sm:gap-3 ${calcs.length ? '' : 'lg:grid-cols-4'}`}>
                {items.map((d, i) => (
                  <AlertPoster key={d.key} d={d} site={site} index={i} />
                ))}
              </div>
              <p className={`mt-4 text-xs leading-relaxed ${dark ? 'text-white/60' : 'text-muted'}`}>{t.calendarNote}</p>
            </div>
          )}
          {calcs.length > 0 && (
            <div className={withCalendar ? 'lg:col-span-5 lg:pt-9' : 'mx-auto w-full max-w-2xl'} {...reveal('up', 1)}>
              <ImpactoCalc t={t} locale={site.locale} only={calcs.length === 1 ? calcs[0] : undefined} />
            </div>
          )}
        </div>
      </div>
    </Band>
  )
}

/* ═════════════════════════════ Equipo ═════════════════════════════ */

export async function ImpactoTeam({ block, site }: OverrideProps<'teamGrid'>) {
  const team = await getTeam(site.locale, block.limit ?? 4)
  const tone = toneFrom(block.theme, 'white')
  const dark = isDark(tone)
  return (
    <Band tone={tone}>
      <div className="container-site">
        <Heading
          eyebrow={block.eyebrow}
          title={block.title}
          intro={block.intro}
          dark={dark}
          aside={<ArrowLink href={href(site.locale, 'equipo')} label={site.dict.common.viewAll} dark={dark} />}
        />
        {team.length ? (
          <div className="grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-4">
            {team.map((p, i) => (
              <TeamTile key={p.id} person={p} dict={site.dict} index={i} />
            ))}
          </div>
        ) : (
          <p className="text-muted">{site.dict.team.empty}</p>
        )}
      </div>
    </Band>
  )
}

/* ═════════════════════════════ Testimonios ═════════════════════════════ */

export async function ImpactoTestimonials({ block, site, index }: OverrideProps<'testimonials'>) {
  const chosen = (block.items ?? []).filter((t) => typeof t === 'object')
  const items = chosen.length ? chosen : await getTestimonials(site.locale)
  if (!items.length) return null
  // Justo después de una portada (azul noche) la sección va en blanco para no fundirse con ella.
  const tone: Tone = block.theme === 'dark' ? 'navy' : index <= 1 ? 'white' : 'navy'
  const dark = isDark(tone)
  return (
    <Band tone={tone}>
      <div className="container-site">
        <Heading eyebrow={block.eyebrow} title={block.title} dark={dark} />
        <div className="grid gap-3 lg:grid-cols-2">
          {items.map((t, i) => {
            if (typeof t !== 'object') return null
            const pt: Tone = i % 2 === 0 ? (dark ? 'royal' : 'navy') : 'blue'
            return (
              <figure
                key={t.id}
                {...reveal('up', i, 120)}
                className={`imp-dogear imp-dark on-dark relative isolate flex min-h-[400px] flex-col overflow-hidden p-8 text-white sm:p-12 ${
                  pt === 'blue' ? 'imp-on-blue bg-accent' : pt === 'royal' ? 'bg-[#0a1a6e]' : 'bg-ink'
                }`}
              >
                <span aria-hidden className={`imp-display block h-16 text-[8rem] leading-[0.9] ${pt === 'blue' ? 'text-white/35' : 'text-accent'}`}>
                  “
                </span>
                <blockquote className="relative mt-4 text-[1.08rem] leading-relaxed font-semibold sm:text-[1.3rem] sm:leading-[1.55]">
                  {t.quote}
                </blockquote>
                <figcaption className="mt-auto flex items-center gap-4 pt-10">
                  <ClientMark logo={t.logo} name={t.author} tone={pt} />
                  <span>
                    <span className="imp-display block text-base">{t.author}</span>
                    <span className="mt-1 block text-[0.62rem] font-bold tracking-[0.16em] text-white/70 uppercase">
                      {[t.position, t.company].filter(Boolean).join(' · ')}
                    </span>
                  </span>
                </figcaption>
              </figure>
            )
          })}
        </div>
      </div>
    </Band>
  )
}

/* ═════════════════════════════ Características ═════════════════════════════ */

// Sectores → foto de ejemplo (por palabras clave en es/en/pt/it; si no, por posición).
const sectorKeys: [RegExp, DemoPhotoKey][] = [
  [/comerc|trade|retail|distrib/i, industryPhoto.comercio],
  [/constru|inmob|real estate|imobil|immobil/i, 'cranes'],
  [/log[ií]st|transp/i, industryPhoto.logistica],
  [/turis|touris|hotel/i, 'team-lounge'],
  [/agro|agri/i, industryPhoto.agro],
  [/profes/i, 'hero-consult'],
]
const sectorFallback: DemoPhotoKey[] = ['port', 'cranes', 'cargo-ship', 'team-lounge', 'warehouse', 'hero-consult']
const sectorPhoto = (title: string, i: number): DemoPhotoKey =>
  sectorKeys.find(([re]) => re.test(title))?.[1] ?? sectorFallback[i % sectorFallback.length]
const lifePhotos: DemoPhotoKey[] = ['workshop', 'conference', 'consult-women', 'whiteboard', 'office-view', 'team-workshop']
// Galería por página (sin repetir las fotos de la portada ni de otros bloques de la misma página).
const galleryPhotos: Record<string, DemoPhotoKey[]> = {
  nosotros: ['team-friends', 'team-workshop', 'kickoff-room', 'team-event', 'team-lounge', 'conference'],
  'cultura-msa': ['seminar', 'team-event', 'team-lounge', 'team-laptop', 'meeting-table', 'hands-team'],
}

export function ImpactoFeatures({ block, page }: OverrideProps<'features'>) {
  const items = block.items ?? []
  if (!items.length) return null
  const withText = items.some((it) => it.text)
  const sectors = page === 'inicio' || page === 'casos-de-exito' || items.filter((it) => sectorKeys.some(([re]) => re.test(it.title))).length >= 3

  // Misión y visión: dúo de pósters.
  if (items.length === 2) {
    const tone = toneFrom(block.theme, 'white')
    const dark = isDark(tone)
    return (
      <Band tone={tone}>
        <div className="container-site">
          <Heading eyebrow={block.eyebrow} title={block.title} intro={block.intro} dark={dark} />
          <div className="grid gap-3 lg:grid-cols-2">
            {items.map((item, i) => (
              <article
                key={item.id ?? i}
                {...reveal('up', i, 120)}
                className={`imp-dark on-dark relative isolate flex min-h-[360px] flex-col overflow-hidden p-8 text-white sm:p-12 ${
                  i % 2 ? 'imp-on-blue bg-accent' : 'bg-ink'
                }`}
              >
                <Dots className="top-0 right-0 h-40 w-56 text-white/15 [mask-image:linear-gradient(225deg,#000,transparent_75%)]" />
                <h3 className="imp-display relative text-[3.2rem] leading-[0.9] sm:text-[5rem] lg:text-[5.75rem]">
                  {item.title}
                </h3>
                {item.text && <p className="relative mt-auto pt-10 text-base leading-relaxed font-medium text-white/90 sm:text-lg">{item.text}</p>}
              </article>
            ))}
          </div>
        </div>
      </Band>
    )
  }

  // Valores: manifiesto en mayúsculas.
  if (!withText) {
    const tone = toneFrom(block.theme, 'mist')
    const dark = isDark(tone)
    return (
      <Band tone={tone}>
        <div className="container-site grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <Heading eyebrow={block.eyebrow} title={block.title} intro={block.intro} dark={dark} className="!mb-0" />
            </div>
          </div>
          <ol className={`border-t lg:col-span-8 ${dark ? 'border-white/15' : 'border-ink/15'}`}>
            {items.map((item, i) => (
              <li
                key={item.id ?? i}
                {...reveal('left', i, 60)}
                className={`group flex items-baseline gap-5 border-b py-5 sm:gap-8 sm:py-6 ${dark ? 'border-white/15' : 'border-ink/15'}`}
              >
                <span className={`w-7 shrink-0 text-[0.68rem] font-extrabold tracking-[0.18em] ${dark ? 'text-[#1aa3ff]' : 'text-accent'}`}>{pad2(i + 1)}</span>
                <span className="imp-display text-[1.45rem] leading-[1] transition duration-300 group-hover:translate-x-2 group-hover:text-accent sm:text-4xl lg:text-[2.6rem]">
                  {item.title}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </Band>
    )
  }

  // Sectores: mosaicos con foto y panel diagonal.
  if (sectors) {
    const tone = toneFrom(block.theme, 'white')
    const dark = isDark(tone)
    return (
      <Band tone={tone}>
        <div className="container-site">
          <Heading eyebrow={block.eyebrow} title={block.title} intro={block.intro} dark={dark} />
          <div className="grid gap-2 sm:grid-cols-2 sm:gap-3 lg:grid-cols-3">
            {items.map((item, i) => (
              <article key={item.id ?? i} {...reveal('zoom', i, 70)} className="group relative isolate aspect-[4/3] overflow-hidden bg-[#0a1a6e] text-white">
                <Photo demo={sectorPhoto(item.title, i)} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="transition duration-700 ease-out group-hover:scale-[1.05]" />
                <span aria-hidden className="imp-cut absolute inset-0 bg-ink/90 [--a:46%] [--b:28%] [--ha:38%] [--hb:16%]" />
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <span className="flex items-center gap-3 text-[0.62rem] font-extrabold tracking-[0.2em] text-[#1aa3ff]">
                    {pad2(i + 1)}
                    <Icon name={item.icon ?? 'shield'} className="size-4" />
                  </span>
                  <h3 className="imp-display mt-2 text-lg leading-[1.05] sm:text-[1.3rem]">{item.title}</h3>
                  {item.text && <p className="mt-2 text-[0.85rem] leading-snug text-white/75">{item.text}</p>}
                </div>
              </article>
            ))}
          </div>
        </div>
      </Band>
    )
  }

  // Vida en MSA (y otras listas con texto): tarjetas numeradas con foto.
  const tone = toneFrom(block.theme, 'mist')
  const dark = isDark(tone)
  const five = items.length === 5
  return (
    <Band tone={tone}>
      <div className="container-site">
        <Heading eyebrow={block.eyebrow} title={block.title} intro={block.intro} dark={dark} />
        <div className={`grid gap-3 sm:grid-cols-2 ${five ? 'lg:grid-cols-6' : 'lg:grid-cols-3'}`}>
          {items.map((item, i) => (
            <article
              key={item.id ?? i}
              {...reveal('up', i, 80)}
              className={`group flex flex-col ${dark ? 'bg-white/[0.06]' : 'bg-white'} ${five ? (i < 2 ? 'lg:col-span-3' : 'lg:col-span-2') : ''} ${five && i === 4 ? 'sm:col-span-2 lg:col-span-2' : ''}`}
            >
              <div className={`relative overflow-hidden ${five && i < 2 ? 'aspect-[16/9]' : 'aspect-[16/10]'}`}>
                <Photo demo={lifePhotos[i % lifePhotos.length]} sizes="(min-width: 1024px) 50vw, (min-width: 640px) 50vw, 100vw" className="transition duration-700 ease-out group-hover:scale-[1.05]" />
                <span aria-hidden className="imp-cut absolute inset-0 bg-accent [--a:84%] [--b:70%] [--ha:78%] [--hb:58%]" />
                <span className="imp-display absolute bottom-3 left-4 text-2xl text-white">{pad2(i + 1)}</span>
              </div>
              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <h3 className={`imp-display text-lg sm:text-xl ${dark ? 'text-white' : 'text-ink'}`}>{item.title}</h3>
                {item.text && <p className={`mt-3 text-[0.92rem] leading-relaxed ${dark ? 'text-white/70' : 'text-muted'}`}>{item.text}</p>}
              </div>
            </article>
          ))}
        </div>
      </div>
    </Band>
  )
}

/* ═════════════════════════════ Galería (feed de Instagram) ═════════════════════════════ */

export function ImpactoGallery({ block, site, page }: OverrideProps<'gallery'>) {
  const images = (block.images ?? []).filter(hasMedia)
  const tiles = images.length
    ? images.slice(0, 12).map((m) => ({ media: m, demo: undefined }))
    : (galleryPhotos[page] ?? photoSets.culture.slice(0, 6)).map((demo) => ({ media: undefined, demo }))
  const link = resolveLink(block.link, linkCtx(site))
  const tone = toneFrom(block.theme, 'white')
  const dark = isDark(tone)
  const c = copyFor(site.locale)
  const ig = site.settings.instagram
  const handle = ig ? '@' + (ig.replace(/\/+$/, '').split('/').pop() ?? 'msaconsultores') : null
  return (
    <Band tone={tone}>
      <div className="container-site">
        <Heading eyebrow={block.eyebrow} title={block.title} intro={block.intro} dark={dark} />
        <div className={`mb-4 flex flex-wrap items-center justify-between gap-4 border-y py-4 ${dark ? 'border-white/15' : 'border-ink/10'}`}>
          <div className="flex items-center gap-4">
            <span className="grid size-14 shrink-0 place-items-center rounded-full bg-ink p-[3px] ring-2 ring-accent ring-offset-2 ring-offset-transparent">
              <span className="grid size-full place-items-center rounded-full bg-ink text-[9px] text-white">
                <Logo compact />
              </span>
            </span>
            <span>
              <span className="imp-display block text-base">{handle ?? 'MSA Consultores'}</span>
              <span className={`mt-1 flex items-center gap-1.5 text-[0.62rem] font-bold tracking-[0.16em] uppercase ${dark ? 'text-white/60' : 'text-muted'}`}>
                <Icon name="instagram" className="size-3.5" />
                {c.instagram}
              </span>
            </span>
          </div>
          <div className="flex flex-wrap gap-3">
            {ig && <Btn link={{ href: ig, external: true, kind: 'custom' }} label={c.followInstagram} variant={dark ? 'white' : 'navy'} />}
            {link && <Btn link={link} label={link.label || site.dict.common.learnMore} variant={dark ? 'ghost' : 'outline'} />}
          </div>
        </div>
        <div className="grid grid-cols-3 gap-1 sm:gap-1.5 lg:grid-cols-6">
          {tiles.map((t, i) => (
            <div key={i} {...reveal('zoom', i, 60)} className="group relative aspect-square overflow-hidden bg-[#0a1a6e]">
              <Photo media={t.media} demo={t.demo} size="card" sizes="(min-width: 1024px) 17vw, 33vw" className="transition duration-700 ease-out group-hover:scale-[1.06]" />
              <span aria-hidden className="absolute inset-0 grid place-items-center bg-ink/0 text-white opacity-0 transition duration-300 group-hover:bg-ink/45 group-hover:opacity-100">
                <Icon name="instagram" className="size-7" />
              </span>
            </div>
          ))}
        </div>
      </div>
    </Band>
  )
}

/* ═════════════════════════════ Blog ═════════════════════════════ */

export async function ImpactoPosts({ block, site }: OverrideProps<'latestPosts'>) {
  const posts = await getPosts(site.locale, { category: block.category ?? 'all', limit: block.limit ?? 3 })
  if (!posts.length) return null
  const tone = toneFrom(block.theme, 'white')
  const dark = isDark(tone)
  return (
    <Band tone={tone}>
      <div className="container-site">
        <Heading
          eyebrow={block.eyebrow}
          title={block.title}
          dark={dark}
          aside={<ArrowLink href={href(site.locale, 'blog')} label={site.dict.common.viewAll} dark={dark} />}
        />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((p, i) => (
            <div key={p.id} {...reveal('up', i, 90)}>
              <PostTile post={p} site={site} index={i} />
            </div>
          ))}
        </div>
      </div>
    </Band>
  )
}

/* ═════════════════════════════ Preguntas frecuentes ═════════════════════════════ */

export function ImpactoFaq({ block, site }: OverrideProps<'faq'>) {
  const items = block.items ?? []
  if (!items.length) return null
  const tone = toneFrom(block.theme, 'mist')
  const dark = isDark(tone)
  const wa = whatsappHref(site.settings.whatsappNumber, site.whatsappMessage)
  return (
    <Band tone={tone}>
      <div className="container-site grid gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <Heading eyebrow={block.eyebrow} title={block.title} dark={dark} className="!mb-8" />
            {wa && <Btn link={{ href: wa, external: true, kind: 'whatsapp' }} label={site.dict.common.writeWhatsApp} variant={dark ? 'ghost' : 'outline'} />}
          </div>
        </div>
        <div className="lg:col-span-7">
          <FaqList items={items} dark={dark} />
        </div>
      </div>
    </Band>
  )
}

/* ═════════════════════════════ Cierre ═════════════════════════════ */

export function ImpactoCta({ block, site, page }: OverrideProps<'cta'>) {
  const ctx = linkCtx(site)
  const primary = resolveLink(block.primary, ctx)
  const secondary = resolveLink(block.secondary, ctx)
  const demo: DemoPhotoKey = page === 'nosotros' ? 'meeting-table' : page === 'casos-de-exito' ? 'client-tablet' : 'hero-consult'
  return (
    <DiagonalCta
      title={block.title}
      text={block.text}
      demo={demo}
      actions={
        <div className="flex flex-wrap items-center gap-3">
          {primary && <Btn link={primary} label={primary.label || site.dict.nav.book} variant="white" />}
          {secondary && <Btn link={secondary} label={secondary.label || site.dict.common.writeWhatsApp} variant="ghost" />}
        </div>
      }
    />
  )
}

/* ═════════════════════════════ Texto ═════════════════════════════ */

export function ImpactoContent({ block }: OverrideProps<'content'>) {
  const tone = toneFrom(block.theme, 'white')
  const dark = isDark(tone)
  return (
    <Band tone={tone}>
      <div className="container-site grid gap-8 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div {...reveal('up')}>
            {block.eyebrow && (
              <Label dark={dark} className="mb-6">
                {block.eyebrow}
              </Label>
            )}
            {block.title && (
              <h2 className="imp-display text-[1.9rem] sm:text-[2.6rem] lg:text-[2.9rem]">
                <Hl text={block.title} />
              </h2>
            )}
            <span aria-hidden className="mt-8 block h-1 w-14 bg-accent" />
          </div>
        </div>
        <div className="lg:col-span-7 lg:pt-2" {...reveal('up', 1)}>
          <RichText data={block.body} className="imp-lead" />
        </div>
      </div>
    </Band>
  )
}

export function ImpactoImageText({ block, site, page }: OverrideProps<'imageText'>) {
  const tone = toneFrom(block.theme, 'white')
  const dark = isDark(tone)
  const link = resolveLink(block.link, linkCtx(site))
  const demo: DemoPhotoKey = page === 'cultura-msa' ? 'kickoff-room' : page === 'nosotros' ? 'city-towers' : 'office-open'
  const imageLeft = block.imagePosition === 'left'
  return (
    <Band tone={tone}>
      <div className="container-site grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div className={`lg:col-span-6 ${imageLeft ? 'lg:order-2' : ''}`}>
          <div {...reveal('up')}>
            {block.eyebrow && (
              <Label dark={dark} className="mb-6">
                {block.eyebrow}
              </Label>
            )}
            {block.title && (
              <h2 className="imp-display text-[2.05rem] sm:text-5xl lg:text-[3.3rem]">
                <Hl text={block.title} />
              </h2>
            )}
          </div>
          <div className="mt-8" {...reveal('up', 1)}>
            <RichText data={block.body} className="imp-lead" />
          </div>
          {link && (
            <div className="mt-9">
              <Btn link={link} label={link.label || site.dict.common.learnMore} variant={dark ? 'white' : 'blue'} />
            </div>
          )}
        </div>
        <div className={`relative lg:col-span-6 ${imageLeft ? 'lg:order-1' : ''}`}>
          <Dots className={`-bottom-6 h-40 w-48 text-accent/30 ${imageLeft ? '-left-6' : '-right-6'}`} />
          <div className="relative">
            <Slice
              media={block.image}
              demo={demo}
              revealOnScroll
              responsive={false}
              edge="left"
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="relative aspect-[4/3] [--cut:16%] lg:aspect-[5/4]"
              photoClassName="parallax"
            />
          </div>
        </div>
      </div>
    </Band>
  )
}
