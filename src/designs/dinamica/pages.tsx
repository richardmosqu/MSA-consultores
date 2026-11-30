// Páginas fijas de la propuesta D · Dinámica: /servicios, /servicios/[slug], /equipo, /blog,
// /blog/[slug] y /contacto. Misma gramática: cabecera compacta en degradado + retícula bento.
import Link from 'next/link'
import { Fragment, Suspense } from 'react'
import { ButtonLink } from '@/components/ButtonLink'
import { Icon } from '@/components/Icon'
import { MediaImage, hasMedia } from '@/components/Media'
import { Photo, hasPhoto } from '@/components/Photo'
import { RichText } from '@/components/RichText'
import { ServicesBar, ServicesSideNav } from '@/components/ServicesNav'
import { WhatsAppMessage } from '@/components/WhatsApp'
import { ContactForm } from '@/app/(frontend)/[locale]/contacto/ContactForm'
import { fill, href } from '@/i18n'
import { photoForPerson, photoForPost, photoForService } from '@/lib/demo-photos'
import { bookingLink, whatsappHref } from '@/lib/links'
import type { Site } from '@/lib/site'
import type { Team } from '@/payload-types'
import type { PageOverrides } from '../types'
import { BlogBoard, BlogBoardView } from './BlogBoard'
import { ClosingPanel, DeadlinesTile, DepartmentsBento, FaqTiles, PopEndTile, PostCard, PostFeature, PostRow, ServiceBento, postInfo } from './blocks'
import { copyFor } from './copy'
import { NeedsPanel } from './Hero'
import { OfficeChip, OfficeTile, XiiiTile } from './Live'
import { ArrowBox, PageHero, SectionHead, SmartLink, heading, initials, pad } from './ui'

type Props<K extends keyof PageOverrides> = Parameters<NonNullable<PageOverrides[K]>>[0]

const plain = (t: string) => t.replace(/\*/g, '')
const lgSpan: Record<number, string> = { 1: 'lg:col-span-1', 2: 'lg:col-span-2', 3: 'lg:col-span-3', 4: 'lg:col-span-4' }

function Closing({ site }: { site: Site }) {
  const wa = whatsappHref(site.settings.whatsappNumber, site.whatsappMessage)
  return (
    <ClosingPanel
      site={site}
      title={site.dict.brand.tagline.replace(/(\S+)$/, '*$1*')}
      text={site.dict.contact.intro}
      primary={{ ...site.booking, label: site.dict.nav.book }}
      secondary={wa ? { href: wa, external: true, kind: 'whatsapp', label: site.dict.common.writeWhatsApp } : null}
    />
  )
}

/* ─────────────────────────── /servicios ─────────────────────────── */

export function ServicesPage({ site, services, crumbs }: Props<'services'>) {
  const { dict } = site
  const c = copyFor(site.locale)
  return (
    <>
      <PageHero
        crumbs={crumbs}
        eyebrow={dict.services.eyebrow}
        title={dict.services.title}
        intro={dict.services.intro}
        demo="meeting-laptops"
        aside={<OfficeChip t={dict.tools} locale={site.locale} tone="pop" />}
      >
        <div className="mt-9 flex flex-wrap items-center gap-3">
          <ButtonLink link={site.booking} label={dict.nav.book} />
          <ButtonLink link={{ href: '#necesidades', external: false, kind: 'internal' }} label={c.needs.diagnosis} variant="glass" arrow={false} />
        </div>
      </PageHero>

      <section className="py-16 sm:py-24">
        <div className="container-site">
          <SectionHead
            eyebrow={dict.common.serviceAreas}
            title={`${services.length} *${c.highlights.areasTitle.toLowerCase()}*`}
            intro={c.highlights.areasText}
          />
          {services.length ? (
            <ServiceBento
              services={services}
              site={site}
              end={<PopEndTile link={{ href: '#necesidades' }} label={plain(c.needs.title)} caption={c.needs.diagnosis} />}
            />
          ) : (
            <p className="text-muted">{dict.services.empty}</p>
          )}
        </div>
      </section>

      <section id="necesidades" className="scroll-mt-24 bg-surface py-16 sm:py-24">
        <div className="container-site">
          <NeedsPanel site={site} />
        </div>
      </section>

      <DepartmentsBento site={site} eyebrow={dict.contact.optionBook} title={c.departments.bookTitle} intro={dict.contact.optionBookText} action="booking" />
      <Closing site={site} />
    </>
  )
}

/* ─────────────────────────── /servicios/[slug] ─────────────────────────── */

export function ServicePage({ site, service, crumbs }: Props<'service'>) {
  const { dict, settings } = site
  const c = copyFor(site.locale)
  const waMessage = service.whatsappMessage || fill(dict.whatsapp.service, { service: service.title })
  const wa = whatsappHref(settings.whatsappNumber, waMessage)
  const booking = bookingLink(settings, site.locale, service.bookingUrl)
  const current = href(site.locale, 'servicios', service.slug ?? '')
  const links = site.serviceLinks
  const index = links.findIndex((l) => l.href === current)
  const features = service.features ?? []
  const faq = service.faq ?? []
  const body = service.body as { root?: { children?: unknown[] } } | null | undefined
  const hasBody = Boolean(body?.root?.children?.length)
  const prev = index >= 0 && links.length > 1 ? links[(index - 1 + links.length) % links.length] : null
  const next = index >= 0 && links.length > 1 ? links[(index + 1) % links.length] : null
  const slugOf = (h: string) => h.split('/').pop()

  return (
    <>
      <WhatsAppMessage message={waMessage} />
      <PageHero
        crumbs={crumbs}
        eyebrow={dict.common.serviceAreas}
        title={service.title}
        intro={service.summary}
        media={service.image}
        demo={photoForService(service.slug)}
        aside={
          <>
            <span className="dn-chip">
              <Icon name={service.icon ?? 'shield'} className="size-4" />
              {index >= 0 ? `${pad(index + 1)} / ${pad(links.length)}` : dict.common.serviceAreas}
            </span>
            {features.length > 0 && (
              <span className="dn-chip is-glass">
                {features.length} {c.service.points}
              </span>
            )}
          </>
        }
      >
        <div className="mt-9 flex flex-wrap items-center gap-3">
          <ButtonLink link={booking} label={dict.common.bookThisService} />
          {wa && <ButtonLink link={{ href: wa, external: true, kind: 'whatsapp' }} label={dict.common.writeWhatsApp} variant="glass" />}
        </div>
      </PageHero>

      <div className="pt-3 lg:hidden">
        <ServicesBar links={links} current={current} label={dict.common.serviceAreas} />
      </div>

      <section className="py-10 sm:py-16">
        <div className="container-site grid gap-3 lg:grid-cols-12">
          <aside className="hidden lg:col-span-4 lg:block xl:col-span-3">
            <div className="sticky top-28">
              <ServicesSideNav
                links={links}
                current={current}
                title={dict.common.serviceAreas}
                allHref={href(site.locale, 'servicios')}
                allLabel={dict.common.allServices}
              />
            </div>
          </aside>

          <div className="grid content-start gap-3 lg:col-span-8 xl:col-span-9">
            {hasBody && (
              <div className="dn-tile bg-surface p-7 sm:p-10">
                <p className="dn-eyebrow mb-5 text-muted">{c.service.about}</p>
                <RichText data={service.body} className="dn-prose !text-lg !text-ink sm:!text-xl" />
              </div>
            )}

            {features.length > 0 && (
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="dn-tile dn-dark flex flex-col justify-between gap-6 bg-ink p-7 text-white sm:col-span-2 sm:flex-row sm:items-end sm:p-9">
                  <div>
                    <p className="dn-eyebrow is-pop text-white/60">{c.service.sheet}</p>
                    <h2 className={`${heading} mt-4 text-5xl sm:text-6xl`}>{dict.common.whatWeDo}</h2>
                  </div>
                  <p className="flex items-end gap-3">
                    <span className="font-display text-7xl leading-[0.8] font-bold text-pop">{features.length}</span>
                    <span className="pb-1 text-sm text-white/60">{c.service.points}</span>
                  </p>
                </div>
                {features.map((f, i) => (
                  <div key={f.id ?? i} data-reveal="up" style={{ '--reveal-delay': `${i * 60}ms` } as React.CSSProperties}>
                    <div className="dn-tile flex h-full items-start gap-4 bg-surface p-5 sm:p-6">
                      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-pop font-display text-lg font-bold text-ink">{pad(i + 1)}</span>
                      <p className="pt-1.5 leading-snug font-medium text-ink">{f.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="grid gap-3 md:grid-cols-[1.45fr_1fr]">
              <div className="dn-tile dn-grad on-dark flex flex-col p-7 text-white sm:p-9">
                <div aria-hidden className="dn-orbits" />
                <p className="dn-eyebrow relative text-white/70">{service.title}</p>
                <h2 className={`${heading} relative mt-4 text-5xl sm:text-6xl`}>{c.service.book}</h2>
                <p className="relative mt-4 max-w-md text-white/75">{c.service.bookText}</p>
                <div className="relative mt-auto flex flex-wrap items-center gap-3 pt-8">
                  <ButtonLink link={booking} label={dict.nav.book} />
                  {wa && <ButtonLink link={{ href: wa, external: true, kind: 'whatsapp' }} label="WhatsApp" variant="glass" />}
                </div>
              </div>
              <OfficeTile t={dict.tools} locale={site.locale} title={c.tools.office} hours={settings.hours} />
            </div>

            {faq.length > 0 && (
              <div className="pt-8">
                <h2 className={`${heading} mb-6 text-5xl text-ink`}>{dict.common.faq}</h2>
                <FaqTiles items={faq} />
              </div>
            )}

            {prev && next && (
              <nav aria-label={`${dict.common.prevArea} / ${dict.common.nextArea}`} className="grid gap-3 pt-8 sm:grid-cols-2">
                {[
                  { l: prev, label: dict.common.prevArea, dir: 'prev' },
                  { l: next, label: dict.common.nextArea, dir: 'next' },
                ].map(({ l, label, dir }) => (
                  <Link key={dir} href={l.href} className="group dn-tile dn-lift flex min-h-[170px] flex-col justify-between bg-ink p-6 text-white">
                    <div className="dn-zoom absolute inset-0 -z-10 opacity-50">
                      <Photo demo={photoForService(slugOf(l.href))} sizes="(min-width: 640px) 40vw, 100vw" />
                    </div>
                    <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-[#060d2e] to-[#060d2e]/40" />
                    <span className={`flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-white/70 uppercase ${dir === 'next' ? 'justify-end' : ''}`}>
                      {dir === 'prev' && <Icon name="arrow" className="size-4 rotate-180" />}
                      {label}
                      {dir === 'next' && <Icon name="arrow" className="size-4" />}
                    </span>
                    <span className={`${heading} text-3xl sm:text-4xl ${dir === 'next' ? 'text-right' : ''}`}>{l.label}</span>
                  </Link>
                ))}
              </nav>
            )}
          </div>
        </div>
      </section>
    </>
  )
}

/* ─────────────────────────── /equipo ─────────────────────────── */

function PersonTile({ person, site }: { person: Team; site: Site }) {
  const { dict } = site
  const demo = photoForPerson(person.name)
  const wa = whatsappHref(site.settings.whatsappNumber, fill(dict.whatsapp.team, { name: person.name }))
  return (
    <article className="group dn-tile dn-lift relative flex h-full min-h-[340px] flex-col bg-surface sm:min-h-[400px]">
      {hasPhoto(person.photo, demo) ? (
        <div className="dn-zoom absolute inset-0 -z-10">
          <Photo media={person.photo} demo={demo} size="portrait" sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" />
        </div>
      ) : (
        <div className="absolute inset-0 -z-10 grid place-items-center bg-gradient-to-br from-[#1f3a9e] to-[#2c4fbf]">
          <span className="font-display text-8xl font-bold text-white/90">{initials(person.name)}</span>
        </div>
      )}
      <div aria-hidden className="dn-shade absolute inset-0 -z-10" />
      <div className="flex justify-end gap-2 p-4">
        {person.linkedin && (
          <a
            href={person.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${dict.common.linkedin} · ${person.name}`}
            className="grid size-10 place-items-center rounded-xl bg-white text-ink transition hover:bg-pop"
          >
            <Icon name="linkedin" className="size-4" />
          </a>
        )}
        {wa && (
          <a
            href={wa}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={fill(dict.common.bookWith, { name: person.name })}
            data-track="whatsapp-team"
            className="grid size-10 place-items-center rounded-xl bg-white/15 text-white ring-1 ring-white/25 backdrop-blur transition hover:bg-pop hover:text-ink"
          >
            <Icon name="whatsapp" className="size-4" />
          </a>
        )}
      </div>
      <div className="mt-auto p-5 text-white">
        <h3 className="font-display text-[1.9rem] leading-[0.95] font-bold uppercase">{person.name}</h3>
        <p className="mt-1.5 text-sm text-white/75">{person.role}</p>
        {person.languages && person.languages.length > 1 && (
          <p className="mt-3 flex flex-wrap gap-1.5" aria-label={dict.common.languages}>
            {person.languages.map((l) => (
              <span key={l} className="rounded-full bg-white/15 px-2.5 py-0.5 text-[0.65rem] font-semibold uppercase">
                {l}
              </span>
            ))}
          </p>
        )}
        {person.bio && <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-white/75">{person.bio}</p>}
      </div>
    </article>
  )
}

export function TeamPage({ site, groups, crumbs }: Props<'team'>) {
  const { dict } = site
  const c = copyFor(site.locale).team
  const people = groups.flatMap((g) => g.people)
  const filled = groups.filter((g) => g.people.length > 0)
  const empty = groups.filter((g) => g.people.length === 0 && g.group)
  const teamWa = whatsappHref(site.settings.whatsappNumber, site.whatsappMessage)
  // Retraso escalonado por posición en la retícula (4 columnas).
  const delays = new Map<string, number>()
  let slot = 0
  for (const g of filled) {
    delays.set(`g-${g.group?.id ?? 'none'}`, slot++ % 4)
    for (const p of g.people) delays.set(`p-${p.id}`, slot++ % 4)
  }
  const delay = (key: string) => ({ '--reveal-delay': `${(delays.get(key) ?? 0) * 70}ms` }) as React.CSSProperties
  return (
    <>
      <PageHero
        crumbs={crumbs}
        eyebrow={dict.team.badge}
        title={dict.team.title}
        intro={dict.team.intro}
        demo="kickoff-room"
        aside={
          <>
            <span className="dn-chip">
              <span className="font-display text-base leading-none font-bold">{people.length}</span> {c.people}
            </span>
            <span className="dn-chip is-glass">
              <span className="font-display text-base leading-none font-bold">{groups.length}</span> {c.groups}
            </span>
          </>
        }
      />

      <section className="py-16 sm:py-24">
        <div className="container-site">
          {groups.length === 0 && <p className="text-muted">{dict.team.empty}</p>}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {filled.map(({ group, people: ps }, gi) => (
              <Fragment key={group?.id ?? 'none'}>
                <div data-reveal="up" style={delay(`g-${group?.id ?? 'none'}`)}>
                  <div className={`dn-tile dn-dark flex h-full min-h-[220px] flex-col p-6 text-white sm:p-7 ${gi % 2 ? 'bg-gradient-to-br from-[#1f3a9e] to-[#2c4fbf]' : 'bg-ink'}`}>
                    <span className="flex items-center justify-between">
                      <span className="font-display text-lg font-bold text-pop">{pad(gi + 1)}</span>
                      <span className="dn-chip" aria-label={`${ps.length} ${c.people}`}>
                        <Icon name="talent" className="size-3.5" />
                        {ps.length}
                      </span>
                    </span>
                    <h2 className={`${heading} mt-auto pt-10 text-4xl sm:text-5xl`}>{group?.name ?? dict.team.eyebrow}</h2>
                    {group?.description && <p className="mt-3 text-sm leading-relaxed text-white/70">{group.description}</p>}
                  </div>
                </div>
                {ps.map((p) => (
                  <div key={p.id} data-reveal="up" style={delay(`p-${p.id}`)}>
                    <PersonTile person={p} site={site} />
                  </div>
                ))}
              </Fragment>
            ))}
            {filled.length > 0 && (
              <div data-reveal="up" className={`${(filled.length + people.length) % 2 ? 'sm:col-span-1' : 'sm:col-span-2'} ${lgSpan[4 - ((filled.length + people.length) % 4)]}`}>
                <div className="dn-tile flex h-full min-h-[260px] flex-col bg-pop p-6 text-ink sm:p-8">
                  <p className="dn-eyebrow text-ink/70">{dict.contact.optionTalk}</p>
                  <p className={`${heading} mt-auto pt-10 text-4xl sm:text-5xl`}>{dict.contact.optionBook}</p>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-ink/75">{dict.contact.optionTalkText}</p>
                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <SmartLink link={site.booking} track="booking-team" className="group inline-flex items-center gap-4 rounded-2xl bg-ink py-2 pr-2 pl-5 font-semibold text-white">
                      {dict.nav.book}
                      <ArrowBox tone="pop" size="sm" />
                    </SmartLink>
                    {teamWa && (
                      <a
                        href={teamWa}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-track="whatsapp-team"
                        className="inline-flex h-14 items-center gap-2 rounded-2xl px-4 font-semibold ring-1 ring-ink/25 transition hover:bg-white/50"
                      >
                        <Icon name="whatsapp" className="size-5" />
                        WhatsApp
                      </a>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>

          {empty.length > 0 && (
            <div className="mt-20">
              <h2 className={`${heading} mb-8 text-5xl text-ink sm:text-6xl`}>{c.more}</h2>
              <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {empty.map(({ group }, i) => (
                  <li key={group!.id} data-reveal="up" style={{ '--reveal-delay': `${i * 70}ms` } as React.CSSProperties}>
                    <div className="dn-tile flex h-full flex-col bg-surface p-6">
                      <span className="flex items-center justify-between gap-3">
                        <span className="grid size-10 place-items-center rounded-xl bg-pop text-ink">
                          <Icon name="talent" className="size-5" />
                        </span>
                        <span className="dn-chip is-line">{c.soon}</span>
                      </span>
                      <h3 className="mt-8 font-display text-3xl leading-[0.95] font-bold text-ink uppercase">{group!.name}</h3>
                      {group!.description && <p className="mt-3 text-sm leading-relaxed text-muted">{group!.description}</p>}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>
      <Closing site={site} />
    </>
  )
}

/* ─────────────────────────── /blog ─────────────────────────── */

const categories = ['all', 'noticias', 'articulos', 'actividades'] as const

export function BlogPage({ site, posts, crumbs }: Props<'blog'>) {
  const { dict } = site
  const c = copyFor(site.locale).posts
  const props = {
    label: dict.blog.eyebrow,
    empty: dict.blog.empty,
    categories: categories.map((value) => ({ value, label: dict.blog.categories[value] })),
    items: posts.map((p, i) => ({
      id: p.id,
      category: p.category,
      feature: <PostFeature post={p} site={site} index={i} />,
      row: <PostRow post={p} site={site} index={i} />,
      card: <PostCard post={p} site={site} index={i} />,
    })),
  }
  return (
    <>
      <PageHero
        crumbs={crumbs}
        eyebrow={dict.blog.eyebrow}
        title={dict.blog.title}
        intro={dict.blog.intro}
        demo="laptop-pen"
        aside={
          <span className="dn-chip">
            <span className="font-display text-base leading-none font-bold">{posts.length}</span> {c.count}
          </span>
        }
      />
      <section className="py-14 sm:py-20">
        <div className="container-site">
          <Suspense fallback={<BlogBoardView {...props} />}>
            <BlogBoard {...props} />
          </Suspense>
        </div>
      </section>
    </>
  )
}

/* ─────────────────────────── /blog/[slug] ─────────────────────────── */

export function PostPage({ site, post, related, crumbs }: Props<'post'>) {
  const { dict } = site
  const c = copyFor(site.locale).posts
  const info = postInfo(post, site)
  const longDate = post.publishedAt
    ? new Intl.DateTimeFormat(site.locale, { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(post.publishedAt))
    : null
  const author = post.author && typeof post.author === 'object' ? post.author : null
  const service = post.relatedService && typeof post.relatedService === 'object' ? post.relatedService : null
  const gallery = (post.gallery ?? []).filter(hasMedia)
  const waMessage = fill(dict.whatsapp.post, { title: post.title })
  const wa = whatsappHref(site.settings.whatsappNumber, waMessage)
  // Herramienta en vivo relacionada con el artículo (calculadora del XIII o próximos vencimientos).
  const tool = /decimo|xiii/.test(post.slug ?? '') ? 'xiii' : service?.slug === 'fiscal-y-tributario' ? 'deadlines' : null

  return (
    <article>
      <WhatsAppMessage message={waMessage} />
      <PageHero
        crumbs={crumbs}
        eyebrow={info.category}
        title={post.title}
        intro={post.excerpt}
        media={post.cover}
        demo={photoForPost(post.slug)}
        titleSize="md"
      >
        <p className="mt-7 flex flex-wrap items-center gap-2 text-sm text-white/75">
          {longDate && (
            <span className="dn-chip is-glass">
              <Icon name="calendar" className="size-3.5" />
              <span className="sr-only">{dict.common.publishedOn} </span>
              <time dateTime={post.publishedAt ?? undefined}>{longDate}</time>
            </span>
          )}
          {author && (
            <span className="dn-chip is-glass">
              {dict.common.by} <span className="font-semibold text-white">{author.name}</span>
            </span>
          )}
        </p>
      </PageHero>

      <div className="container-site grid gap-10 py-14 sm:py-20 lg:grid-cols-12 lg:gap-14">
        <div className="min-w-0 lg:col-span-8">
          <RichText data={post.content} className="dn-prose sm:!text-[1.08rem]" />

          {gallery.length > 0 && (
            <div className="mt-14">
              <h2 className={`${heading} mb-6 text-4xl text-ink`}>{dict.common.gallery}</h2>
              <div className="grid auto-rows-[140px] grid-cols-2 gap-3 sm:auto-rows-[180px] sm:grid-cols-3">
                {gallery.map((m, i) => (
                  <div key={m.id} className={`dn-tile relative ${i === 0 ? 'col-span-2 row-span-2' : ''}`}>
                    <MediaImage media={m} size="card" sizes="(min-width: 640px) 33vw, 50vw" />
                  </div>
                ))}
              </div>
            </div>
          )}

          {service && (
            <div className="dn-tile dn-grad on-dark mt-14 grid gap-6 p-7 text-white sm:grid-cols-[1fr_auto] sm:items-end sm:p-9">
              <div aria-hidden className="dn-orbits" />
              <div className="relative">
                <p className="dn-eyebrow text-white/70">{dict.common.serviceAreas}</p>
                <Link href={href(site.locale, 'servicios', service.slug ?? '')} className={`${heading} mt-4 block text-4xl hover:text-pop sm:text-5xl`}>
                  {service.title}
                </Link>
                {service.summary && <p className="mt-3 max-w-lg text-sm leading-relaxed text-white/70">{service.summary}</p>}
              </div>
              <div className="relative">
                <ButtonLink link={bookingLink(site.settings, site.locale, service.bookingUrl)} label={dict.common.bookThisService} />
              </div>
            </div>
          )}

          <p className="mt-12">
            <Link href={href(site.locale, 'blog')} className="group inline-flex items-center gap-3 text-sm font-semibold text-ink hover:text-accent">
              <span className="grid size-9 place-items-center rounded-xl bg-surface transition group-hover:bg-pop">
                <Icon name="arrow" className="size-4 rotate-180" />
              </span>
              {dict.common.back}
            </Link>
          </p>
        </div>

        <aside className="lg:col-span-4">
          <div className="space-y-3 lg:sticky lg:top-28">
            <div className="dn-tile bg-surface p-6">
              <p className="dn-eyebrow text-muted">{info.category}</p>
              {author && (
                <p className="mt-5 flex items-center gap-3">
                  <span className="grid size-11 place-items-center rounded-full bg-ink font-display text-lg font-bold text-pop">{initials(author.name)}</span>
                  <span>
                    <span className="block font-semibold text-ink">{author.name}</span>
                    <span className="block text-sm text-muted">{author.role}</span>
                  </span>
                </p>
              )}
              {longDate && <p className="mt-4 text-sm text-muted">{longDate}</p>}
            </div>
            {tool === 'xiii' && <XiiiTile t={dict.tools} locale={site.locale} installmentsLabel={copyFor(site.locale).tools.installments} />}
            {tool === 'deadlines' && (
              <div className="dn-tile dn-dark bg-ink">
                <DeadlinesTile site={site} count={3} />
              </div>
            )}
            {wa && (
              <div className="dn-tile dn-dark bg-ink p-6 text-white sm:p-7">
                <Icon name="quote" className="size-8 text-pop" />
                <p className="mt-4 font-display text-3xl leading-[0.95] font-bold uppercase">{c.questions}</p>
                <p className="mt-3 text-sm leading-relaxed text-white/70">{c.questionsText}</p>
                <ButtonLink link={{ href: wa, external: true, kind: 'whatsapp' }} label={c.ask} variant="glass" className="mt-6" />
              </div>
            )}
          </div>
        </aside>
      </div>

      {related.length > 0 && (
        <section className="bg-surface py-16 sm:py-24">
          <div className="container-site">
            <SectionHead title={c.related} action={<SmartLink link={{ href: href(site.locale, 'blog') }} className="group inline-flex items-center gap-4 font-semibold text-ink">{dict.common.viewAll}<ArrowBox size="sm" /></SmartLink>} />
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p, i) => (
                <div key={p.id} data-reveal="up" style={{ '--reveal-delay': `${i * 80}ms` } as React.CSSProperties}>
                  <PostCard post={p} site={site} index={i} />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  )
}

/* ─────────────────────────── /contacto ─────────────────────────── */

export function ContactPage({ site, services, crumbs }: Props<'contact'>) {
  const { dict, settings } = site
  const c = dict.contact
  const k = copyFor(site.locale)
  const wa = whatsappHref(settings.whatsappNumber, site.whatsappMessage)
  const phones = settings.phones ?? []
  const tel = (n: string) => `tel:${n.replace(/[^\d+]/g, '')}`

  return (
    <>
      <PageHero
        crumbs={crumbs}
        eyebrow={c.eyebrow}
        title={c.title}
        intro={c.intro}
        demo="office-corridor"
        aside={<OfficeChip t={dict.tools} locale={site.locale} tone="pop" />}
      >
        <div className="mt-9 flex flex-wrap items-center gap-3">
          <ButtonLink link={site.booking} label={dict.nav.book} />
          {wa && <ButtonLink link={{ href: wa, external: true, kind: 'whatsapp' }} label="WhatsApp" variant="glass" />}
        </div>
      </PageHero>

      <section className="py-14 sm:py-20">
        <div className="container-site">
          <p className="dn-eyebrow mb-6 text-muted">{k.contact.channels}</p>
          <div className="grid gap-3 lg:grid-cols-12">
            {/* Agenda */}
            <div data-reveal="up" className="lg:col-span-5">
              <SmartLink link={site.booking} track="booking-contact" className="group dn-tile dn-lift dn-grad on-dark flex h-full min-h-[280px] flex-col p-7 text-white sm:p-8">
                <span className="flex items-start justify-between">
                  <span className="grid size-12 place-items-center rounded-[14px] bg-pop text-ink">
                    <Icon name="calendar" className="size-6" />
                  </span>
                  <ArrowBox tone="glass" size="md" />
                </span>
                <h2 className={`${heading} mt-auto pt-10 text-5xl`}>{c.optionBook}</h2>
                <p className="mt-3 max-w-sm text-white/75">{c.optionBookText}</p>
              </SmartLink>
            </div>
            {/* Mensaje */}
            <div data-reveal="up" style={{ '--reveal-delay': '80ms' } as React.CSSProperties} className="lg:col-span-4">
              <Link href="#mensaje" className="group dn-tile dn-lift flex h-full min-h-[280px] flex-col bg-surface p-7 text-ink sm:p-8">
                <span className="flex items-start justify-between">
                  <span className="grid size-12 place-items-center rounded-[14px] bg-ink text-pop">
                    <Icon name="mail" className="size-6" />
                  </span>
                  <ArrowBox tone="line" size="md" />
                </span>
                <h2 className={`${heading} mt-auto pt-10 text-4xl`}>{c.optionTalk}</h2>
                <p className="mt-3 text-muted">{c.optionTalkText}</p>
              </Link>
            </div>
            {/* WhatsApp */}
            {wa && (
              <div data-reveal="up" style={{ '--reveal-delay': '160ms' } as React.CSSProperties} className="lg:col-span-3">
                <a
                  href={wa}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-track="whatsapp-contact"
                  className="group dn-tile dn-lift flex h-full min-h-[280px] flex-col bg-pop p-7 text-ink sm:p-8"
                >
                  <span className="flex items-start justify-between">
                    <span className="grid size-12 place-items-center rounded-[14px] bg-ink text-pop">
                      <Icon name="whatsapp" className="size-6" />
                    </span>
                    <ArrowBox tone="ink" size="md" />
                  </span>
                  <h2 className={`${heading} mt-auto pt-10 text-4xl`}>{c.optionWhatsApp}</h2>
                  <p className="mt-3 text-ink/75">{c.optionWhatsAppText}</p>
                </a>
              </div>
            )}
            {/* Estado de la oficina */}
            <div data-reveal="up" className="lg:col-span-4">
              <OfficeTile t={dict.tools} locale={site.locale} title={k.contact.status} hours={settings.hours} />
            </div>
            {/* Datos */}
            <div data-reveal="up" style={{ '--reveal-delay': '80ms' } as React.CSSProperties} className="lg:col-span-8">
              <div className="dn-tile dn-dark flex h-full flex-col bg-ink p-7 text-white sm:p-9">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="dn-eyebrow is-pop text-white/60">{c.infoTitle}</p>
                    <p className={`${heading} mt-4 text-4xl sm:text-5xl`}>{settings.officeName || c.mainOffice}</p>
                  </div>
                  {settings.mapsUrl && (
                    <a
                      href={settings.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-3 rounded-2xl bg-pop py-2 pr-2 pl-4 text-sm font-semibold text-ink"
                    >
                      {c.howToArrive}
                      <span className="grid size-8 place-items-center rounded-xl bg-ink text-pop">
                        <Icon name="pin" className="size-4" />
                      </span>
                    </a>
                  )}
                </div>
                <dl className="mt-auto grid gap-x-8 gap-y-6 pt-10 text-sm sm:grid-cols-2">
                  {settings.address && (
                    <div>
                      <dt className="flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-white/50 uppercase">
                        <Icon name="pin" className="size-4 text-pop" />
                        {c.address}
                      </dt>
                      <dd className="mt-2 leading-relaxed whitespace-pre-line text-white/85">{settings.address}</dd>
                    </div>
                  )}
                  {phones.length > 0 && (
                    <div>
                      <dt className="flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-white/50 uppercase">
                        <Icon name="phone" className="size-4 text-pop" />
                        {c.phone}
                      </dt>
                      {phones.map((p) => (
                        <dd key={p.id ?? p.number} className="mt-2">
                          <a href={tel(p.number)} className="text-white/85 hover:text-pop">
                            {p.number}
                          </a>
                        </dd>
                      ))}
                    </div>
                  )}
                  {settings.email && (
                    <div>
                      <dt className="flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-white/50 uppercase">
                        <Icon name="mail" className="size-4 text-pop" />
                        {c.email}
                      </dt>
                      <dd className="mt-2">
                        <a href={`mailto:${settings.email}`} className="[overflow-wrap:anywhere] text-white/85 hover:text-pop">
                          {settings.email}
                        </a>
                      </dd>
                    </div>
                  )}
                  {settings.hours && (
                    <div>
                      <dt className="flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-white/50 uppercase">
                        <Icon name="clock" className="size-4 text-pop" />
                        {c.hours}
                      </dt>
                      <dd className="mt-2 leading-relaxed text-white/85">{settings.hours}</dd>
                    </div>
                  )}
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      <DepartmentsBento
        site={site}
        all
        action="whatsapp"
        id="departamentos"
        eyebrow={c.departmentsTitle}
        title={k.departments.writeTitle}
        intro={c.departmentsIntro}
        photo="consult-laptop"
        onSurface
      />

      <section id="mensaje" className="scroll-mt-28 py-16 sm:py-24">
        <div className="container-site grid gap-3 lg:grid-cols-12">
          <div className="dn-tile bg-white p-6 ring-1 ring-line sm:p-10 lg:col-span-7">
            <p className="dn-eyebrow text-muted">{c.optionTalk}</p>
            <h2 className={`${heading} mt-5 mb-10 text-5xl text-ink sm:text-6xl`}>{c.formTitle}</h2>
            <ContactForm
              locale={site.locale}
              labels={c.form}
              services={services.map((s) => s.title)}
              privacyHref={href(site.locale, 'privacidad')}
            />
          </div>
          <aside className="grid content-start gap-3 lg:col-span-5">
            <div className="dn-tile h-56 bg-ink sm:h-64">
              <Photo demo="city-towers" sizes="(min-width: 1024px) 40vw, 100vw" className="ken-burns" />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#060d2e]/80 to-transparent" />
              <p className="absolute right-5 bottom-5 left-5 font-display text-4xl leading-none font-bold text-white uppercase">{c.regionalTitle}</p>
            </div>
            {(settings.offices ?? []).length > 0 && (
              <ul className="grid gap-3">
                <li className="dn-tile flex items-start gap-4 bg-pop p-5">
                  <span className="mt-1 size-3 shrink-0 rounded-full bg-ink ring-4 ring-white/60" />
                  <span>
                    <span className="block font-display text-2xl leading-none font-bold text-ink uppercase">{settings.officeName || c.mainOffice}</span>
                    {settings.address && <span className="mt-1.5 block text-sm whitespace-pre-line text-ink/75">{settings.address}</span>}
                  </span>
                </li>
                {(settings.offices ?? []).map((o, i) => (
                  <li key={o.id ?? i} className="dn-tile flex items-start gap-4 bg-surface p-5">
                    <span className={`mt-1 size-3 shrink-0 rounded-full ${o.status === 'soon' ? 'bg-line ring-4 ring-white' : o.status === 'international' ? 'bg-accent ring-4 ring-white' : 'bg-pop ring-4 ring-white'}`} />
                    <span className="flex-1">
                      <span className="flex flex-wrap items-center gap-2 font-display text-2xl leading-none font-bold text-ink uppercase">
                        {o.name}
                        {o.status === 'soon' && <span className="dn-chip is-line font-sans !text-[0.65rem] normal-case">{c.soon}</span>}
                        {o.status === 'international' && <span className="dn-chip font-sans !text-[0.65rem] normal-case">{c.international}</span>}
                      </span>
                      {o.text && <span className="mt-1.5 block text-sm leading-relaxed text-muted">{o.text}</span>}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </aside>
        </div>
      </section>
    </>
  )
}
