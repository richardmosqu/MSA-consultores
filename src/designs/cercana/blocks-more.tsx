// Bloques de B · Cercana (2/2): equipo, publicaciones, testimonios, preguntas frecuentes,
// galería y cierre (CTA).
import Link from 'next/link'
import { ButtonLink, CornerArrow } from '@/components/ButtonLink'
import { Highlight } from '@/components/Highlight'
import { Icon } from '@/components/Icon'
import { MediaImage, hasMedia } from '@/components/Media'
import { Photo, hasPhoto } from '@/components/Photo'
import { OfficeStatus } from '@/components/live/OfficeStatus'
import { reveal } from '@/components/motion/reveal'
import { fill, href, type Dictionary } from '@/i18n'
import { bookingLink, resolveLink, whatsappHref } from '@/lib/links'
import { getPosts, getTeam, getTestimonials } from '@/lib/payload'
import type { Site } from '@/lib/site'
import { photoForPerson, photoForPost, photoSets, type DemoPhotoKey } from '@/lib/demo-photos'
import type { Post, Team, Testimonial } from '@/payload-types'
import type { OverrideProps } from '../types'
import { QuoteSlider } from './client'
import { copyFor } from './copy'
import { CHead, CSection, InitialsAvatar, MoreLink, formatDate, initials, linkCtx, pick } from './ui'

/* ───────────────────────── Equipo ───────────────────────── */

export function PersonCard({ person, site, index = 0, badge }: { person: Team; site: Site; index?: number; badge?: string | null }) {
  const { dict } = site
  const first = person.name.split(/\s+/)[0]
  const wa = whatsappHref(site.settings.whatsappNumber, fill(dict.whatsapp.team, { name: person.name }))
  const demo = photoForPerson(person.name)
  const langs = person.languages ?? []
  return (
    <article {...reveal('up', index, 80)} className="c-person group">
      <div className="relative aspect-[4/5] overflow-hidden rounded-card bg-surface">
        {hasPhoto(person.photo, demo) ? (
          <Photo
            media={person.photo}
            demo={demo}
            size="portrait"
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            className="transition duration-700 group-hover:scale-[1.04]"
          />
        ) : (
          <div className="absolute inset-0 grid place-items-center bg-gradient-to-br from-accent-soft to-surface">
            <span className="grid size-24 place-items-center rounded-dot bg-white font-display text-3xl text-accent">{initials(person.name)}</span>
          </div>
        )}
        <div aria-hidden className="c-person-shade absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/0 to-transparent" />
        {badge && (
          <span className="absolute top-3 left-3 max-w-[70%] truncate rounded-dot bg-white/90 px-2.5 py-1 text-[0.6rem] font-semibold tracking-[0.1em] text-ink uppercase backdrop-blur">
            {badge}
          </span>
        )}
        {/* Pantallas táctiles: acciones como íconos redondos sobre la foto */}
        <div className="c-person-touch absolute top-2.5 right-2.5 flex flex-col gap-1.5">
          {wa && (
            <a
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={fill(dict.common.bookWith, { name: person.name })}
              data-track="team-whatsapp"
              className="grid size-9 place-items-center rounded-dot bg-white/92 text-ink shadow-sm backdrop-blur"
            >
              <Icon name="whatsapp" className="size-4" />
            </a>
          )}
          {person.linkedin && (
            <a
              href={person.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${dict.common.linkedin} · ${person.name}`}
              className="grid size-9 place-items-center rounded-dot bg-white/92 text-ink shadow-sm backdrop-blur"
            >
              <Icon name="linkedin" className="size-4" />
            </a>
          )}
        </div>
        <div className="c-person-overlay absolute inset-x-2.5 bottom-2.5 rounded-ui bg-white/92 p-3.5 text-ink shadow-[0_16px_40px_-20px_rgba(3,8,35,0.6)] backdrop-blur-md">
          {(person.bio || langs.length > 1) && (
            <div className="c-person-extra mb-3 px-0.5">
              {person.bio && <p className="line-clamp-3 text-xs leading-relaxed text-muted">{person.bio}</p>}
              {langs.length > 1 && (
                <p className="mt-2 flex flex-wrap gap-1" aria-label={dict.common.languages}>
                  {langs.map((l) => (
                    <span
                      key={l}
                      title={dict.languageNames[l as keyof Dictionary['languageNames']]}
                      className="rounded-dot bg-surface px-2 py-0.5 text-[0.6rem] font-semibold text-muted uppercase"
                    >
                      {l}
                    </span>
                  ))}
                </p>
              )}
            </div>
          )}
          <div className="flex items-center gap-2">
            {wa && (
              <a
                href={wa}
                target="_blank"
                rel="noopener noreferrer"
                data-track="team-whatsapp"
                className="flex h-10 min-w-0 flex-1 items-center gap-2 rounded-dot bg-ink pr-4 pl-1.5 text-xs font-semibold text-white transition hover:bg-accent"
              >
                <span className="grid size-7 shrink-0 place-items-center rounded-dot bg-white/15">
                  <Icon name="whatsapp" className="size-3.5" />
                </span>
                <span className="truncate">{fill(dict.common.bookWith, { name: first })}</span>
              </a>
            )}
            {person.linkedin && (
              <a
                href={person.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${dict.common.linkedin} · ${person.name}`}
                className="grid size-10 shrink-0 place-items-center rounded-dot bg-surface text-ink transition hover:bg-accent hover:text-white"
              >
                <Icon name="linkedin" className="size-4" />
              </a>
            )}
          </div>
        </div>
      </div>
      <div className="px-1 pt-4">
        <h3 className="font-display text-lg leading-tight text-ink">{person.name}</h3>
        <p className="mt-1 text-sm text-muted">{person.role}</p>
      </div>
    </article>
  )
}

export async function CercanaTeam({ block, site }: OverrideProps<'teamGrid'>) {
  const team = await getTeam(site.locale, block.limit ?? 4)
  const dark = block.theme === 'dark'
  return (
    <CSection theme={block.theme}>
      <div className="container-site">
        <CHead
          eyebrow={block.eyebrow}
          title={block.title}
          intro={block.intro}
          dark={dark}
          aside={<MoreLink href={href(site.locale, 'equipo')} label={site.dict.common.viewAll} dark={dark} />}
        />
        {team.length ? (
          <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-4 sm:gap-y-10 lg:grid-cols-4">
            {team.map((p, i) => (
              <PersonCard key={p.id} person={p} site={site} index={i} />
            ))}
          </div>
        ) : (
          <p className="text-muted">{site.dict.team.empty}</p>
        )}
      </div>
    </CSection>
  )
}

/* ───────────────────────── Publicaciones ───────────────────────── */

const categoryOf = (post: Post, dict: Dictionary) => dict.blog.categories[post.category as keyof Dictionary['blog']['categories']]

/** Publicación destacada: foto grande, categoría, fecha, título y extracto. */
export function FeaturedPost({ post, site, index = 0, priority = false }: { post: Post; site: Site; index?: number; priority?: boolean }) {
  const c = copyFor(site.locale)
  const date = formatDate(post.publishedAt, site.locale)
  return (
    <Link
      href={href(site.locale, 'blog', post.slug ?? '')}
      className="c-featured group flex h-full flex-col rounded-card bg-surface p-3 transition hover:bg-[#edf0f6]"
    >
      <div className="relative aspect-[16/10] overflow-hidden rounded-card-sm bg-accent-soft">
        <Photo
          media={post.cover}
          demo={photoForPost(post.slug, index)}
          size="wide"
          priority={priority}
          sizes="(min-width: 1024px) 55vw, 100vw"
          className="transition duration-700 group-hover:scale-[1.03]"
        />
        <span className="absolute top-4 left-4 rounded-dot bg-white/90 px-3 py-1 text-[0.65rem] font-semibold tracking-[0.12em] text-ink uppercase backdrop-blur">
          {c.featured}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-4 sm:p-6">
        <div className="flex flex-wrap items-center gap-3 text-xs text-muted">
          <span className="pill-label">{categoryOf(post, site.dict)}</span>
          {date && <time dateTime={post.publishedAt ?? undefined}>{date}</time>}
        </div>
        <h3 className="mt-4 font-display text-2xl leading-snug text-ink sm:text-[1.75rem]">{post.title}</h3>
        {post.excerpt && <p className="mt-3 line-clamp-3 leading-relaxed text-muted">{post.excerpt}</p>}
        <span className="mt-auto flex items-center gap-3 pt-6 text-sm font-semibold text-ink">
          {site.dict.common.readMore}
          <CornerArrow />
        </span>
      </div>
    </Link>
  )
}

/** Fila compacta: miniatura, categoría, fecha y título. */
export function PostRow({ post, site, index = 0 }: { post: Post; site: Site; index?: number }) {
  const date = formatDate(post.publishedAt, site.locale, { day: 'numeric', month: 'short', year: 'numeric' })
  return (
    <Link
      href={href(site.locale, 'blog', post.slug ?? '')}
      className="group flex items-center gap-4 rounded-card p-2.5 transition hover:bg-surface sm:gap-5"
    >
      <div className="relative aspect-[4/3] w-28 shrink-0 overflow-hidden rounded-ui bg-accent-soft sm:w-36">
        <Photo media={post.cover} demo={photoForPost(post.slug, index)} size="thumb" sizes="150px" className="transition duration-700 group-hover:scale-[1.06]" />
      </div>
      <div className="min-w-0 flex-1 py-1">
        <p className="flex flex-wrap items-center gap-x-2 text-[0.7rem] font-semibold tracking-[0.08em] text-accent uppercase">
          {categoryOf(post, site.dict)}
          {date && <span className="font-medium tracking-normal text-muted normal-case">· {date}</span>}
        </p>
        <h3 className="mt-1.5 line-clamp-2 font-display text-[1.05rem] leading-snug text-ink sm:text-lg">{post.title}</h3>
      </div>
      <Icon name="arrowUpRight" className="mr-2 hidden size-4 shrink-0 text-muted transition group-hover:rotate-45 group-hover:text-accent sm:block" />
    </Link>
  )
}

/** Tarjeta de publicación para retículas (blog y relacionadas). */
export function PostCardC({ post, site, index = 0, compact = false }: { post: Post; site: Site; index?: number; compact?: boolean }) {
  const date = formatDate(post.publishedAt, site.locale)
  return (
    <Link
      href={href(site.locale, 'blog', post.slug ?? '')}
      className={`c-post group flex h-full w-full rounded-card bg-surface p-3 transition hover:bg-[#edf0f6] ${compact ? 'c-post-compact flex-row' : 'flex-col'}`}
    >
      <div
        className={`c-post-media relative overflow-hidden rounded-card-sm bg-accent-soft ${
          compact ? 'min-h-[120px] w-[36%] shrink-0 sm:w-[44%]' : 'aspect-[16/11]'
        }`}
      >
        <Photo
          media={post.cover}
          demo={photoForPost(post.slug, index)}
          size="card"
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="transition duration-700 group-hover:scale-[1.04]"
        />
      </div>
      <div className={`c-post-body flex min-w-0 flex-1 flex-col ${compact ? 'py-1 pr-1 pl-4 sm:p-5' : 'p-4 sm:p-5'}`}>
        <div className="flex flex-wrap items-center gap-3 text-xs text-muted">
          <span className="pill-label">{categoryOf(post, site.dict)}</span>
          {date && <time dateTime={post.publishedAt ?? undefined}>{date}</time>}
        </div>
        <h3 className={`c-post-title font-display leading-snug text-ink ${compact ? 'mt-3 line-clamp-3 text-base sm:mt-4 sm:text-lg' : 'mt-4 text-lg'}`}>{post.title}</h3>
        {post.excerpt && (
          <p className={`c-post-excerpt mt-2 line-clamp-3 text-sm leading-relaxed text-muted ${compact ? 'hidden sm:[display:-webkit-box]' : ''}`}>{post.excerpt}</p>
        )}
        <div className={`mt-auto justify-end pt-4 ${compact ? 'hidden sm:flex' : 'flex'}`}>
          <CornerArrow />
        </div>
      </div>
    </Link>
  )
}

export async function CercanaPosts({ block, site }: OverrideProps<'latestPosts'>) {
  const posts = await getPosts(site.locale, { category: block.category ?? 'all', limit: block.limit ?? 3 })
  if (!posts.length) return null
  const dark = block.theme === 'dark'
  const [first, ...rest] = posts
  return (
    <CSection theme={block.theme}>
      <div className="container-site">
        <CHead
          eyebrow={block.eyebrow}
          title={block.title}
          dark={dark}
          aside={<MoreLink href={href(site.locale, 'blog')} label={site.dict.common.viewAll} dark={dark} />}
        />
        <div className={`grid gap-4 lg:gap-6 ${rest.length ? 'lg:grid-cols-12' : ''}`}>
          <div {...reveal('up')} className={rest.length ? 'lg:col-span-7' : ''}>
            <FeaturedPost post={first} site={site} />
          </div>
          {rest.length > 0 && rest.length <= 2 && (
            <ul className={`grid gap-4 lg:col-span-5 lg:gap-6 ${rest.length === 2 ? 'lg:grid-rows-2' : ''}`}>
              {rest.map((p, i) => (
                <li key={p.id} {...reveal('up', i + 1, 90)} className="flex">
                  <PostCardC post={p} site={site} index={i + 1} compact />
                </li>
              ))}
            </ul>
          )}
          {rest.length > 2 && (
            <ul className="flex flex-col gap-1 lg:col-span-5">
              {rest.map((p, i) => (
                <li key={p.id} {...reveal('up', i + 1, 90)} className="border-b border-line pb-1 last:border-0">
                  <PostRow post={p} site={site} index={i + 1} />
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </CSection>
  )
}

/* ───────────────────────── Testimonios ───────────────────────── */

function Author({ t, size = 'md', dark = false }: { t: Testimonial; size?: 'md' | 'lg'; dark?: boolean }) {
  return (
    <figcaption className="flex items-center gap-4">
      {hasMedia(t.logo) ? (
        <span className={`relative overflow-hidden rounded-dot bg-white ring-1 ring-line ${size === 'lg' ? 'size-14' : 'size-12'}`}>
          <MediaImage media={t.logo} size="thumb" sizes="56px" className="!object-contain p-1.5" />
        </span>
      ) : (
        <InitialsAvatar name={t.author} dark={dark} className={size === 'lg' ? 'size-14 text-lg' : 'size-12 text-base'} />
      )}
      <span>
        <span className={`block font-semibold ${dark ? 'text-white' : 'text-ink'}`}>{t.author}</span>
        <span className={`block text-sm ${dark ? 'text-white/60' : 'text-muted'}`}>{[t.position, t.company].filter(Boolean).join(' · ')}</span>
      </span>
    </figcaption>
  )
}

export async function CercanaTestimonials({ block, site, page }: OverrideProps<'testimonials'>) {
  const chosen = (block.items ?? []).filter((t): t is Testimonial => typeof t === 'object')
  const items = chosen.length ? chosen : await getTestimonials(site.locale)
  if (!items.length) return null
  const dark = block.theme === 'dark'
  const mist = block.theme === 'mist'
  const c = copyFor(site.locale)

  // Casos de éxito (o un solo testimonio): tarjetas grandes lado a lado.
  if (page === 'casos-de-exito' || items.length === 1) {
    return (
      <CSection theme={block.theme}>
        <div className="container-site">
          <CHead eyebrow={block.eyebrow} title={block.title} dark={dark} />
          <div className={`grid gap-4 ${items.length > 1 ? 'lg:grid-cols-2' : ''}`}>
            {items.map((t, i) => (
              <figure
                key={t.id}
                {...reveal('up', i, 100)}
                className={`flex flex-col rounded-card p-7 sm:p-10 ${i === 0 ? 'on-dark bg-accent text-white' : dark ? 'bg-white/[0.06]' : mist ? 'bg-white' : 'bg-surface'}`}
              >
                <Icon name="quote" className={`size-9 ${i === 0 ? 'text-white/60' : 'text-accent'}`} />
                <blockquote className={`mt-6 font-display text-xl leading-relaxed sm:text-[1.45rem] ${i === 0 || dark ? 'text-white' : 'text-ink'}`}>
                  {t.quote}
                </blockquote>
                <div className={`mt-auto border-t pt-6 ${i === 0 || dark ? 'border-white/20' : 'border-line'} [&>figcaption]:mt-0`}>
                  <div className="pt-2">
                    <Author t={t} dark={i === 0 || dark} />
                  </div>
                </div>
              </figure>
            ))}
          </div>
        </div>
      </CSection>
    )
  }

  // Inicio: un testimonio a la vez, grande y sereno.
  const slides = items.map((t) => (
    <figure key={t.id} className={`flex h-full flex-col rounded-card p-7 sm:p-12 ${dark ? 'bg-white/[0.06]' : mist ? 'bg-white' : 'bg-surface'}`}>
      <Icon name="quote" className="size-10 text-accent" />
      <blockquote className={`mt-6 font-display text-[1.15rem] leading-[1.5] sm:text-[1.6rem] sm:leading-[1.45] lg:text-[1.75rem] ${dark ? 'text-white' : 'text-ink'}`}>{t.quote}</blockquote>
      <div className="mt-auto pt-10">
        <Author t={t} size="lg" dark={dark} />
      </div>
    </figure>
  ))
  return (
    <CSection theme={block.theme}>
      <div className="container-site grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <CHead layout="stack" eyebrow={block.eyebrow} title={block.title} dark={dark} className="!mb-8" />
          <div {...reveal('up', 1)} className="hidden lg:block">
            <div className="flex -space-x-3">
              {items.slice(0, 4).map((t) => (
                <InitialsAvatar key={t.id} name={t.author} className={`size-12 text-sm ring-4 ${mist ? 'ring-surface' : 'ring-white'}`} />
              ))}
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">{items.map((t) => t.company).filter(Boolean).join(' · ')}</p>
          </div>
        </div>
        <div {...reveal('up', 1)} className="lg:col-span-8">
          <QuoteSlider slides={slides} label={block.title ?? c.clientVoice} labels={{ prev: c.prev, next: c.next, slideOf: c.slideOf }} />
        </div>
      </div>
    </CSection>
  )
}

/* ───────────────────────── Preguntas frecuentes ───────────────────────── */

export function CFaqList({
  items,
  surface = 'white',
  openFirst = true,
}: {
  items: { id?: string | null; question: string; answer: string }[]
  surface?: 'white' | 'surface'
  openFirst?: boolean
}) {
  return (
    <div className="space-y-2.5">
      {items.map((item, i) => (
        <details
          key={item.id ?? i}
          open={openFirst && i === 0}
          {...reveal('up', i, 60)}
          className={`c-faq group rounded-card ring-1 transition-shadow duration-300 open:shadow-[0_20px_40px_-30px_rgba(12,26,71,0.4)] ${
            surface === 'white' ? 'bg-white ring-transparent open:ring-accent/20' : 'bg-surface ring-transparent open:bg-white open:ring-line'
          }`}
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 rounded-card px-5 py-5 font-display text-[1.05rem] leading-snug text-ink sm:px-7 sm:text-lg [&::-webkit-details-marker]:hidden">
            {item.question}
            <span className="grid size-9 shrink-0 place-items-center rounded-dot bg-surface text-ink transition duration-300 group-open:rotate-45 group-open:bg-accent group-open:text-white">
              <Icon name="plus" className="size-4" />
            </span>
          </summary>
          <div className="c-faq-body px-5 pb-6 sm:px-7">
            <p className="max-w-2xl leading-relaxed text-muted">{item.answer}</p>
          </div>
        </details>
      ))}
    </div>
  )
}

/** Tarjeta "¿Tienes otra pregunta?" con WhatsApp y agenda. */
export function HelpCard({ site, photo = 'consult-women', surface = 'white' }: { site: Site; photo?: DemoPhotoKey; surface?: 'white' | 'surface' }) {
  const c = copyFor(site.locale)
  const wa = whatsappHref(site.settings.whatsappNumber, site.whatsappMessage)
  return (
    <div {...reveal('up', 1)} className={`overflow-hidden rounded-card p-3 ${surface === 'white' ? 'bg-white' : 'bg-surface'}`}>
      <div className="relative aspect-[16/9] overflow-hidden rounded-card-sm">
        <Photo demo={photo} sizes="(min-width: 1024px) 30vw, 100vw" />
        <OfficeStatus
          t={site.dict.tools}
          locale={site.locale}
          className="absolute bottom-3 left-3 rounded-dot bg-white/90 px-3 py-1.5 text-[0.7rem] font-medium text-ink backdrop-blur"
        />
      </div>
      <div className="p-4 sm:p-5">
        <p className="font-display text-xl leading-tight text-ink">{c.helpTitle}</p>
        <p className="mt-2 text-sm leading-relaxed text-muted">{c.helpText}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {wa && <ButtonLink link={{ href: wa, external: true, kind: 'whatsapp' }} label="WhatsApp" variant="whatsapp" />}
          <ButtonLink link={site.booking} label={site.dict.nav.book} variant="outline" />
        </div>
      </div>
    </div>
  )
}

export function CercanaFaq({ block, site }: OverrideProps<'faq'>) {
  if (!block.items?.length) return null
  const dark = block.theme === 'dark'
  const mist = block.theme === 'mist'
  return (
    <CSection theme={block.theme}>
      <div className="container-site grid gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <CHead layout="stack" eyebrow={block.eyebrow} title={block.title} dark={dark} className="!mb-8" />
            <div className="hidden lg:block">
              <HelpCard site={site} surface={mist ? 'white' : 'surface'} />
            </div>
          </div>
        </div>
        <div className="lg:col-span-7">
          <CFaqList items={block.items} surface={mist || dark ? 'white' : 'surface'} />
          <div className="mt-6 lg:hidden">
            <HelpCard site={site} surface={mist ? 'white' : 'surface'} />
          </div>
        </div>
      </div>
    </CSection>
  )
}

/* ───────────────────────── Galería ───────────────────────── */

const galleryDemo: Record<string, DemoPhotoKey[]> = {
  inicio: ['seminar', 'team-friends', 'team-workshop', 'kickoff-room', 'team-event', 'team-lounge'],
  nosotros: ['team-workshop', 'seminar', 'team-lounge', 'kickoff-room', 'team-event', 'conference'],
  'cultura-msa': ['seminar', 'hero-team', 'conference', 'hands-team', 'meeting-laptops', 'hero-consult'],
}
// Tres columnas cuyas proporciones suman lo mismo (1,25 + 0,75 = 1 + 1 = 0,75 + 1,25): bordes parejos.
const stackRatios = [
  ['md:aspect-[4/5]', 'md:aspect-[4/3]'],
  ['md:aspect-square', 'md:aspect-square'],
  ['md:aspect-[4/3]', 'md:aspect-[4/5]'],
]

export function CercanaGallery({ block, site, page }: OverrideProps<'gallery'>) {
  const dark = block.theme === 'dark'
  const images = (block.images ?? []).filter(hasMedia)
  const demos = galleryDemo[page] ?? photoSets.culture.slice(0, 6)
  const tiles: { media?: (typeof images)[number]; demo?: DemoPhotoKey }[] = images.length
    ? images.map((m) => ({ media: m }))
    : demos.map((demo) => ({ demo }))
  const columns = [0, 1, 2].map((ci) => tiles.filter((_, i) => i % 3 === ci))
  // El panel deja un enlace por defecto (sin texto ni ruta) en las galerías: solo se muestra si se configuró.
  const hasTarget = (block.link?.type === 'internal' && !!block.link.route) || !!block.link?.label
  const link = hasTarget ? resolveLink(block.link, linkCtx(site)) : null
  return (
    <CSection theme={block.theme}>
      <div className="container-site">
        <CHead
          eyebrow={block.eyebrow}
          title={block.title}
          intro={block.intro}
          dark={dark}
          aside={link ? <ButtonLink link={link} label={link.label || site.dict.common.learnMore} variant={dark ? 'light' : 'accent'} /> : undefined}
        />
        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3">
          {columns.map((col, ci) => (
            <div key={ci} className="contents md:flex md:flex-col md:gap-4">
              {col.map((t, k) => (
                <div
                  key={k}
                  {...reveal('zoom', ci + k, 90)}
                  className={`group relative aspect-square overflow-hidden rounded-card ${stackRatios[ci][k % 2]} ${
                    k === col.length - 1 && col.length % 2 === 1 && col.length > 1 ? 'md:flex-1 md:!aspect-auto' : ''
                  }`}
                >
                  <Photo
                    media={t.media}
                    demo={t.demo}
                    size="card"
                    sizes="(min-width: 768px) 33vw, 50vw"
                    className="transition duration-[900ms] ease-out group-hover:scale-[1.05]"
                  />
                  <div aria-hidden className="absolute inset-0 bg-ink/0 transition duration-500 group-hover:bg-ink/10" />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </CSection>
  )
}

/* ───────────────────────── Cierre (CTA) ───────────────────────── */

const ctaPhoto: Record<string, DemoPhotoKey> = {
  inicio: 'hero-consult',
  nosotros: 'team-laptop',
  'casos-de-exito': 'consult-women',
  'cultura-msa': 'team-lounge',
}

export function CtaPanel({
  site,
  title,
  text,
  primary,
  secondary,
  photo = 'meeting-laptops',
}: {
  site: Site
  title: string
  text?: string | null
  primary?: ReturnType<typeof resolveLink>
  secondary?: ReturnType<typeof resolveLink>
  photo?: DemoPhotoKey
}) {
  const c = copyFor(site.locale)
  const phone = site.settings.phones?.[0]?.number
  return (
    <section className="py-2 sm:py-3">
      <div className="c-cta frame on-dark relative isolate overflow-hidden bg-accent text-white">
        <div aria-hidden className="pointer-events-none absolute -bottom-48 -left-24 -z-10 size-[36rem] rounded-full bg-[radial-gradient(closest-side,rgba(255,255,255,0.16),transparent)]" />
        <div aria-hidden className="pointer-events-none absolute top-0 right-0 -z-10 h-full w-2/3 bg-gradient-to-l from-accent-2/60 to-transparent" />
        <div className="container-site relative py-16 sm:py-20 lg:min-h-[460px] lg:py-24">
          <div {...reveal('up')} className="lg:w-[54%] lg:pr-8">
            <OfficeStatus
              t={site.dict.tools}
              locale={site.locale}
              className="rounded-dot bg-white/12 px-3.5 py-1.5 text-xs font-medium text-white ring-1 ring-white/20"
            />
            <h2 className="display-lg mt-6 text-white">
              <Highlight text={title} dark />
            </h2>
            {text && <p className="mt-5 max-w-xl text-base leading-relaxed text-white/90 sm:text-lg">{text}</p>}
            {(primary || secondary) && (
              <div className="mt-9 flex flex-wrap gap-3">
                {primary && <ButtonLink link={primary} label={primary.label || site.dict.nav.book} variant="light" />}
                {secondary && <ButtonLink link={secondary} label={secondary.label || site.dict.common.writeWhatsApp} variant="glass" arrow={false} />}
              </div>
            )}
          </div>
        </div>
        <div
          {...reveal('zoom')}
          className="relative mx-2 mb-2 aspect-[16/10] overflow-hidden rounded-[18px] sm:mx-2.5 sm:mb-2.5 lg:absolute lg:inset-y-2.5 lg:right-2.5 lg:m-0 lg:aspect-auto lg:w-[40%]"
        >
          <Photo demo={photo} sizes="(min-width: 1024px) 40vw, 100vw" className="parallax" />
          {phone ? (
            <a
              href={`tel:${phone.replace(/[^\d+]/g, '')}`}
              className="absolute bottom-4 left-4 flex items-center gap-3 rounded-ui bg-white/92 p-2.5 pr-5 text-ink shadow-[0_20px_40px_-24px_rgba(3,8,35,0.6)] backdrop-blur transition hover:bg-white sm:bottom-5 sm:left-5"
            >
              <span className="grid size-10 shrink-0 place-items-center rounded-dot bg-accent-soft text-accent">
                <Icon name="phone" className="size-4.5" />
              </span>
              <span className="leading-tight">
                <span className="block text-[0.65rem] font-semibold tracking-[0.12em] text-muted uppercase">{c.callUs}</span>
                <span className="mt-0.5 block text-sm font-semibold">{phone}</span>
              </span>
            </a>
          ) : (
            <div className="absolute bottom-4 left-4 flex items-center gap-3 rounded-ui bg-white/92 p-3 pr-4 text-ink backdrop-blur sm:bottom-5 sm:left-5">
              <Icon name="clock" className="size-4.5 text-accent" />
              <span className="text-sm leading-tight font-semibold">{c.responseTime}</span>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export function CercanaCta({ block, site, page }: OverrideProps<'cta'>) {
  const ctx = linkCtx(site)
  return (
    <CtaPanel
      site={site}
      title={block.title}
      text={block.text}
      primary={resolveLink(block.primary, ctx)}
      secondary={resolveLink(block.secondary, ctx)}
      photo={ctaPhoto[page] ?? pick(photoSets.work, 0)}
    />
  )
}

/** Atajo usado por las páginas fijas. */
export const ctaLinks = (site: Site) => ({
  primary: { ...bookingLink(site.settings, site.locale), label: site.dict.nav.book },
  secondary: (() => {
    const wa = whatsappHref(site.settings.whatsappNumber, site.whatsappMessage)
    return wa ? { href: wa, external: true, kind: 'whatsapp' as const, label: 'WhatsApp' } : null
  })(),
})

