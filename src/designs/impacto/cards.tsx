// Piezas compuestas de A · Impacto que comparten bloques y páginas: portada interna, cinta de
// servicios, mosaicos tipo publicación de Instagram (servicios, equipo, blog), agenda por
// departamento, pósters de "alerta fiscal", preguntas frecuentes y cierre diagonal.
import Link from 'next/link'
import { fill, href } from '@/i18n'
import type { Dictionary } from '@/i18n'
import type { Media, Post, Service, Team } from '@/payload-types'
import type { Site } from '@/lib/site'
import { bookingLink, whatsappHref, type ResolvedLink } from '@/lib/links'
import { Breadcrumbs, type Crumb } from '@/components/Breadcrumbs'
import { Icon } from '@/components/Icon'
import { MediaImage, hasMedia } from '@/components/Media'
import { Photo, hasPhoto } from '@/components/Photo'
import { Marquee } from '@/components/motion/Marquee'
import { reveal } from '@/components/motion/reveal'
import type { DeadlineItem } from '@/components/live/deadlines'
import { photoForPerson, photoForPost, photoForService, type DemoPhotoKey } from '@/lib/demo-photos'
import { copyFor } from './copy'
import { Band, Btn, Dots, Hl, Label, Slice, Words, initials, pad2, type Tone } from './ui'

export const linkCtx = (site: Site) => ({ settings: site.settings, locale: site.locale, whatsappMessage: site.whatsappMessage })

/* ─────────────────────────── Portada de páginas internas ─────────────────────────── */

export function PageHero({
  crumbs,
  eyebrow,
  title,
  intro,
  media,
  demo,
  priority = true,
  size = 'lg',
  children,
}: {
  crumbs?: Crumb[]
  eyebrow?: string | null
  title: string
  intro?: string | null
  media?: number | Media | null
  demo?: DemoPhotoKey | null
  priority?: boolean
  /** 'md' para títulos largos (artículos) */
  size?: 'lg' | 'md'
  children?: React.ReactNode
}) {
  const withPhoto = hasPhoto(media, demo)
  const titleCls =
    size === 'md' ? 'text-[1.85rem] sm:text-5xl lg:text-[3.1rem] lg:leading-[0.98]' : 'text-[2.3rem] sm:text-6xl lg:text-[4rem]'
  return (
    <section className="imp-hero on-dark relative isolate flex flex-col overflow-clip bg-ink text-white lg:block">
      <Dots className="imp-fade-dots top-20 -left-10 h-64 w-64 text-[#1aa3ff]/30" />
      <div className={`container-site relative pt-28 pb-12 sm:pt-36 sm:pb-16 lg:flex lg:items-end lg:pb-24 ${withPhoto ? 'lg:min-h-[600px]' : 'lg:min-h-[480px]'}`}>
        <div className={withPhoto ? 'max-w-2xl lg:max-w-[54%] lg:pr-6' : 'max-w-4xl'}>
          {crumbs && (
            <div className="imp-rise">
              <Breadcrumbs items={crumbs} />
            </div>
          )}
          {eyebrow && (
            <div className="imp-rise mb-6" style={{ '--d': '0.05s' } as React.CSSProperties}>
              <Label dark>{eyebrow}</Label>
            </div>
          )}
          <h1 className={`imp-h1 words-in ${titleCls}`}>
            <Words text={title} />
          </h1>
          {intro && (
            <p
              className="imp-rise mt-6 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg"
              style={{ '--d': '0.35s' } as React.CSSProperties}
            >
              {intro}
            </p>
          )}
          {children && (
            <div className="imp-rise mt-8" style={{ '--d': '0.45s' } as React.CSSProperties}>
              {children}
            </div>
          )}
        </div>
      </div>
      {withPhoto && (
        <Slice
          media={media}
          demo={demo}
          priority={priority}
          sizes="(min-width: 1024px) 42vw, 100vw"
          wipe
          className="relative h-56 sm:h-80 lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[42%]"
          photoClassName="ken-burns"
        />
      )}
    </section>
  )
}

/** Botones de agenda + WhatsApp. */
export function BookButtons({
  booking,
  wa,
  bookLabel,
  waLabel,
  onBlue = false,
  className = '',
}: {
  booking: ResolvedLink
  wa: string | null
  bookLabel: string
  waLabel: string
  onBlue?: boolean
  className?: string
}) {
  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      <Btn link={booking} label={bookLabel} variant={onBlue ? 'white' : 'blue'} />
      {wa && <Btn link={{ href: wa, external: true, kind: 'whatsapp' }} label={waLabel} variant="ghost" />}
    </div>
  )
}

/* ─────────────────────────── Cinta de servicios ─────────────────────────── */

export function MarqueeBand({ items }: { items: string[] }) {
  if (!items.length) return null
  return (
    <div aria-hidden className="overflow-clip bg-ink py-7 text-white sm:py-10">
      <Marquee speed={70} gap="2.25rem">
        {items.map((label, i) => (
          <span key={i} className="flex items-center gap-9">
            <span
              className={`imp-display imp-nowrap text-[2.6rem] sm:text-7xl lg:text-[5.5rem] ${i % 2 ? 'text-[#4d82ff]' : ''}`}
            >
              {label}
            </span>
            <span className="block h-9 w-2.5 -skew-x-[20deg] bg-[#1aa3ff] sm:h-14 sm:w-3.5" />
          </span>
        ))}
      </Marquee>
    </div>
  )
}

/* ─────────────────────────── Servicios ─────────────────────────── */

/** Mosaico cuadrado tipo publicación: foto + corte diagonal azul + título en mayúsculas. */
export function ServiceTile({
  service,
  locale,
  index,
  sizes = '(min-width: 1024px) 25vw, 50vw',
}: {
  service: Service
  locale: Site['locale']
  index: number
  sizes?: string
}) {
  return (
    <Link
      href={href(locale, 'servicios', service.slug ?? '')}
      className="group relative isolate block aspect-square overflow-hidden bg-[#0a1a6e] text-white"
    >
      <Photo
        media={service.image}
        demo={photoForService(service.slug)}
        size="card"
        sizes={sizes}
        className="transition duration-700 ease-out group-hover:scale-[1.06]"
      />
      <span aria-hidden className="absolute inset-0 bg-gradient-to-b from-ink/35 to-transparent to-40%" />
      <span
        aria-hidden
        className="imp-cut absolute inset-0 bg-gradient-to-tr from-[#0a1a6e] via-[#11248f] to-[#1f5bff]/95"
      />
      <span className="absolute top-3 left-3 grid size-9 place-items-center bg-ink/70 text-white backdrop-blur-sm sm:top-4 sm:left-4 sm:size-10">
        <Icon name={service.icon ?? 'shield'} className="size-4.5" />
      </span>
      <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-3.5 sm:p-5">
        <span>
          <span className="block text-[0.62rem] font-extrabold tracking-[0.22em] text-[#8fd0ff]">{pad2(index + 1)}</span>
          <span className="imp-display mt-1.5 block text-[0.92rem] leading-[1.02] sm:text-[1.3rem]">{service.title}</span>
        </span>
        <Icon name="arrowUpRight" className="mb-0.5 size-5 shrink-0 transition duration-300 group-hover:rotate-45" strokeWidth={2} />
      </span>
    </Link>
  )
}

/** Mosaico final "Todos los servicios". */
export function AllServicesTile({ label, link, count }: { label: string; link: string; count: number }) {
  return (
    <Link
      href={link}
      className="group relative isolate flex aspect-square flex-col justify-between overflow-hidden bg-ink p-3.5 text-white sm:p-5"
    >
      <Dots className="inset-0 text-[#1aa3ff]/25" />
      <span aria-hidden className="imp-cut imp-cut--fill absolute inset-0 -z-10 bg-accent" />
      <span className="imp-display relative text-[3rem] leading-none text-[#1aa3ff] sm:text-[4.5rem]">{pad2(count)}</span>
      <span className="relative flex items-end justify-between gap-3">
        <span className="imp-display text-[0.92rem] leading-[1.02] sm:text-[1.3rem]">{label}</span>
        <Icon name="arrowUpRight" className="size-5 shrink-0 transition duration-300 group-hover:rotate-45" strokeWidth={2} />
      </span>
    </Link>
  )
}

/* ─────────────────────────── Agenda por departamento ─────────────────────────── */

export function DepartmentTiles({ site, action, all = false }: { site: Site; action: 'booking' | 'whatsapp'; all?: boolean }) {
  const departments = (site.settings.departments ?? []).filter((d) => all || d.showOnHome !== false)
  if (!departments.length) return null
  const n = departments.length
  const cols = n === 5 ? 'lg:grid-cols-5' : n % 4 === 0 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'
  return (
    <div className={`grid grid-cols-2 gap-2 sm:gap-3 md:grid-cols-3 ${cols}`}>
      {departments.map((d, i) => {
        const wa = whatsappHref(d.whatsappNumber || site.settings.whatsappNumber, fill(site.dict.whatsapp.department, { department: d.name }))
        const link = action === 'whatsapp' && wa ? { href: wa, external: true } : bookingLink(site.settings, site.locale, d.bookingUrl)
        const short = d.shortName || d.name
        return (
          <a
            key={d.id ?? i}
            href={link.href}
            {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            data-track={`department-${action}`}
            {...reveal('up', i, 70)}
            className="group relative isolate flex min-h-[210px] flex-col justify-between overflow-hidden bg-[#0a1a6e] p-4 text-white sm:min-h-[250px] sm:p-6"
          >
            <span aria-hidden className="imp-cut imp-cut--fill absolute inset-0 -z-10 bg-accent" />
            <span className="flex items-start justify-between gap-3">
              <span className="grid size-11 place-items-center bg-white/10 text-[#8fd0ff] transition duration-300 group-hover:bg-white group-hover:text-accent">
                <Icon name={action === 'whatsapp' ? 'whatsapp' : (d.icon ?? 'shield')} className="size-5" />
              </span>
              <span className="text-[0.62rem] font-extrabold tracking-[0.2em] text-white/55">{pad2(i + 1)}</span>
            </span>
            <span className="block">
              <span className="imp-display block text-[1.12rem] leading-none sm:text-[1.55rem]">{short}</span>
              {short !== d.name && <span className="mt-2 block text-xs leading-snug text-white/70">{d.name}</span>}
              {d.description && <span className="mt-2 line-clamp-2 block text-xs leading-snug text-white/70">{d.description}</span>}
              <span className="mt-5 inline-flex items-center gap-2 text-[0.62rem] font-extrabold tracking-[0.18em] uppercase">
                {action === 'whatsapp' ? 'WhatsApp' : site.dict.nav.book}
                <Icon name="arrowUpRight" className="size-3.5 transition duration-300 group-hover:rotate-45" strokeWidth={2.4} />
              </span>
            </span>
          </a>
        )
      })}
    </div>
  )
}

/* ─────────────────────────── Equipo ─────────────────────────── */

/** Tarjeta "Meet our team": retrato en marco azul noche y nombre en mayúsculas. */
export function TeamTile({ person, dict, full = false, index = 0 }: { person: Team; dict: Dictionary; full?: boolean; index?: number }) {
  const demo = photoForPerson(person.name)
  return (
    <article {...reveal('up', index, 80)} className="group relative bg-ink p-2 text-white sm:p-2.5">
      <div className="relative aspect-[4/5] overflow-hidden bg-[#0a1a6e]">
        {hasPhoto(person.photo, demo) ? (
          <Photo
            media={person.photo}
            demo={demo}
            size="portrait"
            sizes="(min-width: 1024px) 25vw, 50vw"
            className="transition duration-700 ease-out group-hover:scale-[1.04]"
          />
        ) : (
          <div className="absolute inset-0 grid place-items-center bg-gradient-to-br from-[#11248f] to-ink">
            <span className="imp-display text-5xl text-white/90">{initials(person.name)}</span>
          </div>
        )}
        <span aria-hidden className="imp-cut absolute inset-0 bg-accent/90 [--a:88%] [--b:76%] [--ha:84%] [--hb:68%]" />
        <span className="absolute top-3 left-0 bg-accent px-2.5 py-1.5 text-[0.55rem] font-black tracking-[0.2em] uppercase sm:text-[0.6rem]">
          {dict.team.badge}
        </span>
        {person.linkedin && (
          <a
            href={person.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${dict.common.linkedin} · ${person.name}`}
            className="absolute top-2.5 right-2.5 grid size-9 place-items-center bg-white text-ink transition hover:bg-accent hover:text-white"
          >
            <Icon name="linkedin" className="size-4" />
          </a>
        )}
      </div>
      <div className="px-2 pt-4 pb-3 sm:px-3">
        <h3 className="imp-display text-[0.95rem] leading-tight sm:text-lg">{person.name}</h3>
        <p className="mt-1.5 text-[0.6rem] font-bold tracking-[0.16em] text-[#8fd0ff] uppercase sm:text-[0.66rem]">{person.role}</p>
        {full && person.bio && <p className="mt-3 text-sm leading-relaxed text-white/70">{person.bio}</p>}
        {full && person.languages && person.languages.length > 1 && (
          <p className="mt-3 flex flex-wrap gap-1.5" aria-label={dict.common.languages}>
            {person.languages.map((l) => (
              <span
                key={l}
                title={dict.languageNames[l as keyof Dictionary['languageNames']]}
                className="bg-white/10 px-2 py-0.5 text-[0.6rem] font-bold tracking-wider text-white/80 uppercase"
              >
                {l}
              </span>
            ))}
          </p>
        )}
      </div>
    </article>
  )
}

/* ─────────────────────────── Blog ─────────────────────────── */

export const postDate = (post: Post, locale: string) =>
  post.publishedAt
    ? new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(post.publishedAt)).replace('.', '')
    : null

export const postCategory = (post: Post, dict: Dictionary) =>
  dict.blog.categories[post.category as keyof Dictionary['blog']['categories']]

/** Publicación tipo carrusel de Instagram: foto 4:5 y panel azul noche con corte diagonal. */
export function PostTile({ post, site, index = 0, sizes = '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw' }: { post: Post; site: Site; index?: number; sizes?: string }) {
  const date = postDate(post, site.locale)
  const category = postCategory(post, site.dict)
  return (
    <Link
      href={href(site.locale, 'blog', post.slug ?? '')}
      className="group relative isolate block aspect-square overflow-hidden bg-[#0a1a6e] text-white sm:aspect-[4/5]"
    >
      <Photo
        media={post.cover}
        demo={photoForPost(post.slug, index)}
        size="card"
        sizes={sizes}
        className="transition duration-700 ease-out group-hover:scale-[1.05]"
      />
      {category && (
        <span className="absolute top-4 left-4 bg-accent px-2.5 py-1.5 text-[0.6rem] font-black tracking-[0.18em] uppercase">
          {category}
        </span>
      )}
      <span className="imp-cut imp-cut--panel absolute inset-x-0 bottom-0 block bg-ink/95 px-5 pt-14 pb-5 sm:px-6 sm:pb-6">
        {date && (
          <time dateTime={post.publishedAt ?? undefined} className="block text-[0.62rem] font-bold tracking-[0.2em] text-[#1aa3ff] uppercase">
            {date}
          </time>
        )}
        <span className="mt-2.5 flex items-end justify-between gap-4">
          <span className="imp-display line-clamp-4 block text-[1.05rem] leading-[1.08] sm:text-[1.15rem]">{post.title}</span>
          <Icon name="arrowUpRight" className="mb-0.5 size-5 shrink-0 transition duration-300 group-hover:rotate-45" strokeWidth={2} />
        </span>
      </span>
    </Link>
  )
}

/** Publicación destacada (primera del blog): foto con corte diagonal y panel con extracto. */
export function FeaturedPost({ post, site, label }: { post: Post; site: Site; label: string }) {
  const date = postDate(post, site.locale)
  const category = postCategory(post, site.dict)
  return (
    <Link
      href={href(site.locale, 'blog', post.slug ?? '')}
      className="group imp-dark relative isolate grid overflow-hidden bg-ink text-white lg:grid-cols-12"
    >
      <span className="relative block aspect-[16/10] overflow-hidden lg:col-span-7 lg:aspect-auto lg:min-h-[460px]">
        <Photo
          media={post.cover}
          demo={photoForPost(post.slug)}
          size="wide"
          sizes="(min-width: 1024px) 60vw, 100vw"
          className="transition duration-700 ease-out group-hover:scale-[1.04]"
        />
        <span aria-hidden className="absolute inset-y-0 right-0 hidden w-24 bg-ink [clip-path:polygon(100%_0,100%_100%,0_100%)] lg:block" />
      </span>
      <span className="relative flex flex-col p-6 sm:p-10 lg:col-span-5 lg:py-12 lg:pr-12 lg:pl-4">
        <span className="flex flex-wrap items-center gap-3">
          <span className="bg-accent px-2.5 py-1.5 text-[0.6rem] font-black tracking-[0.18em] uppercase">{label}</span>
          {category && <span className="text-[0.62rem] font-bold tracking-[0.2em] text-[#1aa3ff] uppercase">{category}</span>}
        </span>
        <span className="imp-display mt-6 block text-[1.7rem] leading-[1.02] sm:text-[2.2rem]">{post.title}</span>
        {post.excerpt && <span className="mt-5 block text-[0.95rem] leading-relaxed text-white/70">{post.excerpt}</span>}
        <span className="mt-auto flex items-center justify-between gap-4 pt-8">
          {date && (
            <time dateTime={post.publishedAt ?? undefined} className="text-[0.65rem] font-bold tracking-[0.2em] text-white/60 uppercase">
              {date}
            </time>
          )}
          <span className="inline-flex items-center gap-2 text-[0.68rem] font-extrabold tracking-[0.16em] uppercase">
            {site.dict.common.readMore}
            <Icon name="arrowUpRight" className="size-4 transition duration-300 group-hover:rotate-45" strokeWidth={2.2} />
          </span>
        </span>
      </span>
    </Link>
  )
}

/* ─────────────────────────── Alertas fiscales ─────────────────────────── */

/** Póster cuadrado "ALERTA FISCAL" con la fecha en grande. */
export function AlertPoster({ d, site, index }: { d: DeadlineItem; site: Site; index: number }) {
  const c = copyFor(site.locale)
  const tone = index === 0 ? 'bg-accent imp-on-blue' : index % 2 ? 'bg-ink' : 'bg-[#0a1a6e]'
  return (
    <article
      {...reveal('up', index, 80)}
      className={`imp-dark relative isolate flex aspect-square flex-col justify-between overflow-hidden p-4 text-white sm:p-6 ${tone}`}
    >
      <Dots className="top-0 right-0 h-1/2 w-1/2 text-white/15 [mask-image:linear-gradient(225deg,#000,transparent_70%)]" />
      <span aria-hidden className="absolute -right-6 -bottom-6 h-24 w-2 rotate-[35deg] bg-white/15 sm:h-32" />
      <p className="relative flex items-center justify-between gap-2 text-[0.55rem] font-black tracking-[0.2em] uppercase sm:text-[0.62rem]">
        <span>{d.area === 'laboral' ? c.laborAlert : c.fiscalAlert}</span>
        {d.urgent && <span className="soft-pulse size-2 shrink-0 rounded-full bg-white" aria-hidden />}
      </p>
      <div className="relative">
        <time dateTime={d.date} className="imp-display flex items-baseline gap-2 text-[2.6rem] leading-[0.85] sm:text-[4.25rem]">
          {d.day}
          <span className="text-[0.38em] tracking-[0.04em]">{d.month}</span>
        </time>
        <h3 className="mt-3 line-clamp-3 text-[0.72rem] leading-snug font-extrabold uppercase sm:text-[0.82rem]">{d.title}</h3>
        <p className={`mt-2 text-[0.6rem] font-bold tracking-[0.16em] uppercase sm:text-[0.66rem] ${index === 0 ? 'text-white' : 'text-[#8fd0ff]'}`}>
          {d.left}
        </p>
      </div>
    </article>
  )
}

/* ─────────────────────────── Preguntas frecuentes ─────────────────────────── */

export function FaqList({ items, dark = false }: { items: { id?: string | null; question: string; answer: string }[]; dark?: boolean }) {
  return (
    <div className={`border-t ${dark ? 'border-white/15' : 'border-ink/15'}`}>
      {items.map((item, i) => (
        <details key={item.id ?? i} className={`imp-faq group border-b ${dark ? 'border-white/15' : 'border-ink/15'}`}>
          <summary className="flex cursor-pointer list-none items-start gap-4 py-6 sm:gap-6">
            <span className={`mt-1 text-[0.68rem] font-extrabold tracking-[0.18em] ${dark ? 'text-[#1aa3ff]' : 'text-accent'}`}>{pad2(i + 1)}</span>
            <span className="imp-faq-q flex-1 text-[0.98rem] leading-snug font-black uppercase transition-colors sm:text-lg">{item.question}</span>
            <span
              className={`imp-faq-icon grid size-9 shrink-0 place-items-center transition duration-300 ${dark ? 'bg-white text-ink' : 'bg-ink text-white'}`}
            >
              <Icon name="plus" className="size-4" strokeWidth={2.4} />
            </span>
          </summary>
          <p className={`-mt-1 pr-12 pb-7 pl-9 leading-relaxed sm:pl-12 ${dark ? 'text-white/70' : 'text-muted'}`}>{item.answer}</p>
        </details>
      ))}
    </div>
  )
}

/* ─────────────────────────── Cierre diagonal ─────────────────────────── */

/** Bloque azul eléctrico con borde diagonal y foto detrás (CTA). */
export function DiagonalCta({
  title,
  text,
  actions,
  demo = 'hero-consult',
  label,
}: {
  title: string
  text?: string | null
  actions: React.ReactNode
  demo?: DemoPhotoKey
  label?: string | null
}) {
  return (
    <section className="imp-dark imp-on-blue on-dark relative isolate overflow-clip bg-ink text-white">
      <div aria-hidden className="absolute inset-y-0 right-0 hidden w-[46%] overflow-hidden lg:block">
        <Photo demo={demo} sizes="46vw" className="parallax" />
        <span className="absolute inset-0 bg-[#0a1a6e]/35 mix-blend-multiply" />
      </div>
      <div className="imp-diag-right-lg relative bg-accent lg:w-[66%]">
        <Dots className="imp-fade-dots -top-10 right-24 h-72 w-72 text-white/25" />
        <div className="container-site relative py-20 sm:py-28 lg:mr-0 lg:max-w-none lg:pr-44 lg:pl-[max(3rem,calc((100vw-80rem)/2+3rem))]">
          {label && (
            <div className="mb-6" {...reveal('fade')}>
              <Label dark>{label}</Label>
            </div>
          )}
          <div {...reveal('fade')} className="imp-reveal-wipe">
            <h2 className="imp-wipe-child imp-display max-w-3xl text-[2.4rem] sm:text-6xl lg:text-[4.6rem]">
              <Hl text={title} />
            </h2>
          </div>
          {text && <p className="mt-6 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">{text}</p>}
          <div className="mt-10">{actions}</div>
        </div>
      </div>
    </section>
  )
}

/** Mosaicos de áreas para navegar dentro de un servicio (escritorio: lista; móvil: cinta). */
export function AreaList({ site, current, title }: { site: Site; current: string; title: string }) {
  const c = copyFor(site.locale)
  return (
    <nav aria-label={title} className="bg-ink p-6 text-white">
      <p className="text-[0.62rem] font-extrabold tracking-[0.22em] text-[#1aa3ff] uppercase">{title}</p>
      <ul className="mt-4 divide-y divide-white/10">
        {site.serviceLinks.map((l, i) => {
          const active = l.href === current
          return (
            <li key={l.href}>
              <Link
                href={l.href}
                aria-current={active ? 'page' : undefined}
                className={`group flex items-center gap-3 py-3 text-[0.72rem] leading-snug font-extrabold tracking-[0.1em] uppercase transition ${
                  active ? 'text-white' : 'text-white/60 hover:text-white'
                }`}
              >
                <span className={`w-6 shrink-0 text-[0.6rem] ${active ? 'text-[#1aa3ff]' : 'text-white/35'}`}>{pad2(i + 1)}</span>
                <span className="flex-1">{l.label}</span>
                {active && <span aria-hidden className="h-3 w-1.5 -skew-x-[20deg] bg-accent" />}
              </Link>
            </li>
          )
        })}
      </ul>
      <Link
        href={href(site.locale, 'servicios')}
        className="mt-4 flex items-center justify-between border-t border-white/10 pt-4 text-[0.66rem] font-extrabold tracking-[0.16em] uppercase hover:text-[#1aa3ff]"
      >
        {c.allAreas}
        <Icon name="arrowUpRight" className="size-4" />
      </Link>
    </nav>
  )
}

export function AreaStrip({ site, current, label }: { site: Site; current: string; label: string }) {
  return (
    <nav aria-label={label} className="border-b border-ink/10 bg-white">
      <ul className="imp-scroll-x container-site flex gap-1 overflow-x-auto py-3">
        {site.serviceLinks.map((l, i) => {
          const active = l.href === current
          return (
            <li key={l.href} className="shrink-0">
              <Link
                href={l.href}
                aria-current={active ? 'page' : undefined}
                className={`flex items-center gap-2 px-3.5 py-2.5 text-[0.62rem] font-extrabold tracking-[0.14em] whitespace-nowrap uppercase transition ${
                  active ? 'bg-ink text-white' : 'bg-[#f1f4fb] text-ink hover:bg-accent hover:text-white'
                }`}
              >
                <span className={active ? 'text-[#1aa3ff]' : 'text-accent'}>{pad2(i + 1)}</span>
                {l.label}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

/** Logo del cliente en testimonios (si lo hay) o sus iniciales. */
export function ClientMark({ logo, name, tone }: { logo?: number | Media | null; name: string; tone: Tone }) {
  if (hasMedia(logo)) {
    return (
      <span className="relative size-14 shrink-0 overflow-hidden bg-white">
        <MediaImage media={logo} size="thumb" sizes="56px" className="!object-contain p-1.5" />
      </span>
    )
  }
  return (
    <span
      className={`imp-display grid size-14 shrink-0 place-items-center text-lg ${tone === 'blue' ? 'bg-ink text-white' : 'bg-white text-ink'}`}
      aria-hidden
    >
      {initials(name)}
    </span>
  )
}

/** Banda de cierre para páginas fijas (agenda + WhatsApp). */
export function PageCta({ site, title, text, label }: { site: Site; title: string; text?: string | null; label?: string | null }) {
  const wa = whatsappHref(site.settings.whatsappNumber, site.whatsappMessage)
  return (
    <DiagonalCta
      title={title}
      text={text}
      label={label}
      actions={<BookButtons booking={site.booking} wa={wa} bookLabel={site.dict.nav.book} waLabel="WhatsApp" onBlue />}
    />
  )
}

export type { Tone }
export { Band }
