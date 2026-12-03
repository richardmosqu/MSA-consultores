// Páginas fijas de B · Cercana: /servicios, /servicios/[slug], /equipo, /blog, /blog/[slug], /contacto.
import Link from 'next/link'
import { Suspense } from 'react'
import { BlogFilter, BlogFilterView } from '@/app/(frontend)/[locale]/blog/BlogFilter'
import { ContactForm } from '@/app/(frontend)/[locale]/contacto/ContactForm'
import { ButtonLink } from '@/components/ButtonLink'
import { Icon } from '@/components/Icon'
import { MediaImage, hasMedia } from '@/components/Media'
import { Photo, hasPhoto } from '@/components/Photo'
import { RichText } from '@/components/RichText'
import { ServicesBar, ServicesPager, ServicesSideNav } from '@/components/ServicesNav'
import { WhatsAppMessage } from '@/components/WhatsApp'
import { OfficeStatus } from '@/components/live/OfficeStatus'
import { reveal } from '@/components/motion/reveal'
import { fill, href, type Dictionary } from '@/i18n'
import { bookingLink, whatsappHref } from '@/lib/links'
import { getPageBySlug, getServices } from '@/lib/payload'
import { photoForPerson, photoForPost, photoForService } from '@/lib/demo-photos'
import type { PageOverrides } from '../types'
import { findBlock } from '../shared'
import { CercanaDepartments, CercanaTimeline, DeadlinesPanel, DepartmentCards, ServicesBento } from './blocks'
import { CFaqList, CercanaFaq, CtaPanel, PersonCard, PostCardC, ctaLinks } from './blocks-more'
import { copyFor } from './copy'
import { PageHero } from './hero'
import { CHead, CSection, Eyebrow, InitialsAvatar, ServiceTile, formatDate, readingMinutes } from './ui'

type Props<K extends keyof PageOverrides> = Parameters<NonNullable<PageOverrides[K]>>[0]

const heroChip = 'rounded-dot bg-white/90 px-4 py-2.5 text-xs font-semibold text-ink shadow-[0_20px_40px_-24px_rgba(3,8,35,0.6)] backdrop-blur'

/* ───────────────────────── /servicios ───────────────────────── */

export async function ServicesPage({ site, services, crumbs }: Props<'services'>) {
  const { dict } = site
  const c = copyFor(site.locale)
  const home = await getPageBySlug('inicio', site.locale)
  const grid = findBlock(home?.layout ?? [], 'servicesGrid')
  const steps = findBlock(home?.layout ?? [], 'timeline')
  const faq = findBlock(home?.layout ?? [], 'faq')
  const links = ctaLinks(site)
  return (
    <>
      <PageHero
        crumbs={crumbs}
        eyebrow={dict.services.eyebrow}
        title={dict.services.title}
        intro={dict.services.intro}
        photo="meeting-laptops"
        aside={<span className={heroChip}>{fill(c.areasCount, { n: String(services.length) })}</span>}
      >
        <div className="flex flex-wrap gap-3">
          <ButtonLink link={site.booking} label={dict.nav.book} />
          {links.secondary && <ButtonLink link={links.secondary} label={dict.common.writeWhatsApp} variant="glass" />}
        </div>
      </PageHero>

      <section className="py-16 sm:py-24">
        <div className="container-site">
          <CHead
            eyebrow={fill(c.areasCount, { n: String(services.length) })}
            title={grid?.title || c.ourAreas}
            intro={grid?.intro || undefined}
          />
          {services.length ? (
            <ServicesBento
              services={services}
              site={site}
              extra={
                <a
                  href={`#agendar`}
                  className="group relative flex w-full flex-col justify-between overflow-hidden rounded-card bg-surface p-5 text-ink transition hover:bg-accent-soft sm:p-6"
                >
                  <span className="grid size-11 place-items-center rounded-dot bg-white text-accent">
                    <Icon name="calendar" className="size-5" />
                  </span>
                  <span className="flex items-end justify-between gap-3">
                    <span className="font-display text-xl leading-tight sm:text-2xl">{dict.contact.optionBook}</span>
                    <span className="arrow-circle size-11 bg-accent text-white transition group-hover:rotate-45">
                      <Icon name="arrowUpRight" className="size-4" strokeWidth={2} />
                    </span>
                  </span>
                </a>
              }
            />
          ) : (
            <p className="text-muted">{dict.services.empty}</p>
          )}
        </div>
      </section>

      {steps && <CercanaTimeline block={{ ...steps, theme: 'light' }} site={site} index={0} blocks={[]} page="servicios" />}

      <CercanaDepartments
        site={site}
        index={0}
        blocks={[]}
        page="servicios"
        block={{
          blockType: 'departments',
          eyebrow: dict.contact.optionBook,
          title: c.servicesHelpTitle,
          intro: c.servicesHelpText,
          action: 'booking',
          theme: 'mist',
        }}
      />

      {faq && <CercanaFaq block={{ ...faq, theme: 'light' }} site={site} index={0} blocks={[]} page="servicios" />}

      <CtaPanel site={site} title={dict.contact.title} text={dict.contact.intro} primary={links.primary} secondary={links.secondary} photo="consult-laptop" />
    </>
  )
}

/* ───────────────────────── /servicios/[slug] ───────────────────────── */

export async function ServicePage({ site, service, crumbs }: Props<'service'>) {
  const { dict, settings } = site
  const c = copyFor(site.locale)
  const waMessage = service.whatsappMessage || fill(dict.whatsapp.service, { service: service.title })
  const wa = whatsappHref(settings.whatsappNumber, waMessage)
  const booking = bookingLink(settings, site.locale, service.bookingUrl)
  const current = href(site.locale, 'servicios', service.slug ?? '')
  const all = await getServices(site.locale)
  const at = all.findIndex((s) => s.id === service.id)
  const others = [1, 2, 3].map((k) => all[(at + k) % all.length]).filter((s) => s && s.id !== service.id)
  const area = service.slug === 'fiscal-y-tributario' ? 'fiscal' : service.slug === 'recursos-humanos' ? 'laboral' : null
  const hasBody = Boolean((service.body as { root?: { children?: unknown[] } } | null)?.root?.children?.length)

  return (
    <>
      <WhatsAppMessage message={waMessage} />
      <PageHero
        crumbs={crumbs}
        eyebrow={dict.common.serviceAreas}
        title={service.title}
        intro={service.summary}
        media={service.image}
        photo={photoForService(service.slug)}
        aside={
          <span className="grid size-14 place-items-center rounded-dot bg-white text-accent shadow-[0_20px_40px_-24px_rgba(3,8,35,0.6)]">
            <Icon name={service.icon ?? 'shield'} className="size-6" />
          </span>
        }
      >
        <div className="flex flex-wrap gap-3">
          <ButtonLink link={booking} label={dict.common.bookThisService} />
          {wa && <ButtonLink link={{ href: wa, external: true, kind: 'whatsapp' }} label={dict.common.writeWhatsApp} variant="glass" />}
        </div>
      </PageHero>

      <div className="lg:hidden">
        <ServicesBar links={site.serviceLinks} current={current} label={dict.common.serviceAreas} />
      </div>

      <section className="py-12 sm:py-20">
        <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="min-w-0 lg:col-span-7 xl:col-span-8">
            {hasBody && (
              <div {...reveal('up')}>
                <Eyebrow>{c.onThisPage}</Eyebrow>
                <RichText data={service.body} className="c-lead mt-6" />
              </div>
            )}

            {service.features && service.features.length > 0 && (
              <div className="mt-14 first:mt-0">
                <h2 {...reveal('up')} className="display-md text-ink">
                  {dict.common.whatWeDo}
                </h2>
                <p className="mt-2 text-muted">{c.checklistIntro}</p>
                <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                  {service.features.map((f, i) => (
                    <li key={f.id ?? i} {...reveal('up', i, 60)} className="flex items-start gap-4 rounded-card bg-surface p-5">
                      <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-dot bg-accent text-white">
                        <Icon name="chevron" className="size-3.5" strokeWidth={2.4} />
                      </span>
                      <span className="text-[0.95rem] leading-snug text-ink">{f.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div {...reveal('zoom')} className="relative mt-14 aspect-[16/8] overflow-hidden rounded-card">
              <Photo demo={service.slug === 'auditoria' ? 'dashboard' : service.slug === 'compliance' ? 'signing-2' : 'consult-laptop'} sizes="(min-width: 1024px) 60vw, 100vw" className="parallax" />
            </div>

            {area && (
              <div className="mt-14 rounded-card bg-surface p-2 sm:p-3">
                <p className="px-4 pt-4 pb-3 text-xs font-semibold tracking-[0.12em] text-muted uppercase sm:px-5">{c.relatedDeadlines}</p>
                <DeadlinesPanel site={site} count={3} area={area} />
              </div>
            )}

            {service.faq && service.faq.length > 0 && (
              <div className="mt-14">
                <h2 {...reveal('up')} className="display-md mb-7 text-ink">
                  {dict.common.faq}
                </h2>
                <CFaqList items={service.faq} surface="surface" />
              </div>
            )}
          </div>

          <aside className="lg:col-span-5 xl:col-span-4">
            <div className="space-y-4 lg:sticky lg:top-28">
              <div className="on-dark relative overflow-hidden rounded-card bg-accent p-7 text-white sm:p-8">
                <span aria-hidden className="pointer-events-none absolute -top-20 -right-20 size-56 rounded-full border border-white/15" />
                <OfficeStatus t={dict.tools} locale={site.locale} className="text-xs font-medium text-white/85" />
                <p className="mt-5 font-display text-[1.7rem] leading-tight">{dict.common.bookThisService}</p>
                <p className="mt-3 text-sm leading-relaxed text-white/90">{c.bookCardText}</p>
                <div className="mt-7 flex flex-col gap-2.5">
                  <ButtonLink link={booking} label={dict.nav.book} variant="light" className="[&>span:first-child]:flex-1" />
                  {wa && (
                    <ButtonLink
                      link={{ href: wa, external: true, kind: 'whatsapp' }}
                      label="WhatsApp"
                      variant="whatsapp"
                      className="[&>span:first-child]:flex-1"
                    />
                  )}
                </div>
              </div>
              <div className="hidden lg:block">
                <ServicesSideNav
                  links={site.serviceLinks}
                  current={current}
                  title={dict.common.serviceAreas}
                  allHref={href(site.locale, 'servicios')}
                  allLabel={dict.common.allServices}
                />
              </div>
            </div>
          </aside>
        </div>

        <div className="container-site mt-16">
          <ServicesPager links={site.serviceLinks} current={current} prevLabel={dict.common.prevArea} nextLabel={dict.common.nextArea} />
        </div>
      </section>

      {others.length > 0 && (
        <CSection theme="mist">
          <div className="container-site">
            <CHead eyebrow={dict.common.serviceAreas} title={dict.common.otherServices} aside={<ButtonLink link={{ href: href(site.locale, 'servicios'), external: false, kind: 'internal' }} label={dict.common.allServices} variant="outline" />} />
            <div className="grid gap-4 sm:grid-cols-3">
              {others.map((s, i) => (
                <div key={s.id} {...reveal('up', i, 80)} className="flex aspect-[16/10] sm:aspect-[3/4] lg:aspect-[4/3]">
                  <ServiceTile service={s} locale={site.locale} index={i} className="w-full" sizes="(min-width: 640px) 33vw, 100vw" />
                </div>
              ))}
            </div>
          </div>
        </CSection>
      )}
    </>
  )
}

/* ───────────────────────── /equipo ───────────────────────── */

export function TeamPage({ site, groups, crumbs }: Props<'team'>) {
  const { dict } = site
  const c = copyFor(site.locale)
  const withPeople = groups.filter((g) => g.people.length > 0)
  const areasOnly = groups.filter((g) => g.people.length === 0 && g.group?.description)
  const total = withPeople.reduce((n, g) => n + g.people.length, 0)
  const sparse = withPeople.length > 1 && total / withPeople.length < 3
  const links = ctaLinks(site)
  return (
    <>
      <PageHero
        crumbs={crumbs}
        eyebrow={dict.team.badge}
        title={dict.team.title}
        intro={dict.team.intro}
        photo="kickoff-room"
        aside={
          total > 0 ? (
            <span className={`${heroChip} flex items-center gap-3 !py-2 !pl-2`}>
              <span className="flex -space-x-2">
                {withPeople
                  .flatMap((g) => g.people)
                  .slice(0, 4)
                  .map((p) => (
                    <span key={p.id} className="relative size-8 overflow-hidden rounded-full bg-surface ring-2 ring-white">
                      {hasPhoto(p.photo, photoForPerson(p.name)) ? (
                        <Photo media={p.photo} demo={photoForPerson(p.name)} size="thumb" sizes="32px" />
                      ) : (
                        <span className="grid size-full place-items-center text-[0.6rem] text-accent">{p.name[0]}</span>
                      )}
                    </span>
                  ))}
              </span>
              {fill(c.teamCount, { n: String(total) })}
            </span>
          ) : undefined
        }
      >
        <ButtonLink link={site.booking} label={dict.nav.book} />
      </PageHero>

      {sparse ? (
        <>
          {/* Pocas personas por grupo: una sola retícula de retratos (con su área) y, aparte, cómo se organiza el equipo. */}
          <section className="py-16 sm:py-24">
            <div className="container-site">
              <ul className="mb-10 flex flex-wrap gap-2" aria-label={dict.team.eyebrow}>
                {withPeople.map(({ group, people }) => (
                  <li key={group?.id ?? 'none'}>
                    <a
                      href={`#area-${group?.id ?? 'none'}`}
                      className="inline-flex items-center gap-2 rounded-dot bg-surface py-1.5 pr-4 pl-1.5 text-sm font-medium text-ink transition hover:bg-accent-soft"
                    >
                      <span className="grid size-7 place-items-center rounded-dot bg-white text-xs font-semibold text-accent">{people.length}</span>
                      {group?.name ?? dict.team.eyebrow}
                    </a>
                  </li>
                ))}
              </ul>
              <div className={`grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-4 md:grid-cols-3 ${total === 5 ? 'lg:grid-cols-5' : 'lg:grid-cols-4'}`}>
                {withPeople
                  .flatMap(({ group, people }) => people.map((p) => ({ p, badge: group?.name })))
                  .map(({ p, badge }, i) => (
                    <PersonCard key={p.id} person={p} site={site} index={i % 5} badge={badge} />
                  ))}
              </div>
            </div>
          </section>
          <CSection theme="mist">
            <div className="container-site">
              <CHead eyebrow={dict.team.eyebrow} title={c.teamAreas} />
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {groups
                  .filter((g) => g.group)
                  .map(({ group, people }, i) => (
                    <div key={group!.id} id={`area-${group!.id}`} {...reveal('up', i % 4, 70)} className="flex scroll-mt-28 flex-col rounded-card bg-white p-6 sm:p-7">
                      <span className="font-display text-sm text-accent">{String(i + 1).padStart(2, '0')}</span>
                      <h3 className="mt-6 font-display text-xl leading-tight text-ink">{group!.name}</h3>
                      {group!.description && <p className="mt-3 text-sm leading-relaxed text-muted">{group!.description}</p>}
                      {people.length > 0 && (
                        <div className="mt-auto flex items-center gap-3 pt-6">
                          <span className="flex -space-x-2">
                            {people.slice(0, 4).map((p) => (
                              <span key={p.id} className="relative size-8 overflow-hidden rounded-full bg-surface ring-2 ring-white">
                                {hasPhoto(p.photo, photoForPerson(p.name)) ? (
                                  <Photo media={p.photo} demo={photoForPerson(p.name)} size="thumb" sizes="32px" />
                                ) : (
                                  <InitialsAvatar name={p.name} className="size-full text-[0.6rem]" />
                                )}
                              </span>
                            ))}
                          </span>
                          <span className="text-xs font-medium text-muted">{people.length === 1 ? c.teamCountOne : fill(c.teamCount, { n: String(people.length) })}</span>
                        </div>
                      )}
                    </div>
                  ))}
              </div>
            </div>
          </CSection>
        </>
      ) : (
        <>
          <section className="py-16 sm:py-24">
            <div className="container-site space-y-16 sm:space-y-20">
              {groups.length === 0 && <p className="text-muted">{dict.team.empty}</p>}
              {withPeople.map(({ group, people }) => (
                <div key={group?.id ?? 'none'} className="grid gap-8 border-t border-line pt-8 lg:grid-cols-12 lg:gap-10">
                  <div className="lg:col-span-4">
                    <div {...reveal('up')} className="lg:sticky lg:top-28">
                      <div className="flex items-center gap-3">
                        <h2 className="display-md text-ink">{group?.name ?? dict.team.eyebrow}</h2>
                        <span className="rounded-dot bg-accent-soft px-2.5 py-0.5 text-xs font-semibold text-accent">{people.length}</span>
                      </div>
                      {group?.description && <p className="mt-4 leading-relaxed text-muted">{group.description}</p>}
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-4 lg:col-span-8 lg:grid-cols-3">
                    {people.map((p, i) => (
                      <PersonCard key={p.id} person={p} site={site} index={i % 3} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {areasOnly.length > 0 && (
            <CSection theme="mist">
              <div className="container-site">
                <CHead eyebrow={dict.team.eyebrow} title={c.moreAreas} />
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {areasOnly.map(({ group }, i) => (
                    <div key={group!.id} {...reveal('up', i, 70)} className="flex flex-col rounded-card bg-white p-6 sm:p-7">
                      <span className="font-display text-sm text-accent">{String(i + 1).padStart(2, '0')}</span>
                      <h3 className="mt-8 font-display text-xl leading-tight text-ink">{group!.name}</h3>
                      <p className="mt-3 text-sm leading-relaxed text-muted">{group!.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </CSection>
          )}
        </>
      )}

      <CtaPanel site={site} title={dict.contact.title} text={dict.contact.intro} primary={links.primary} secondary={links.secondary} photo="team-laptop" />
    </>
  )
}

/* ───────────────────────── /blog ───────────────────────── */

const categories = ['all', 'noticias', 'articulos', 'actividades'] as const

export function BlogPage({ site, posts, crumbs }: Props<'blog'>) {
  const { dict } = site
  const c = copyFor(site.locale)
  const latest = posts[0]
  const filterProps = {
    label: dict.blog.eyebrow,
    empty: dict.blog.empty,
    categories: categories.map((value) => ({ value, label: dict.blog.categories[value] })),
    items: posts.map((p, i) => ({ id: p.id, category: p.category, node: <PostCardC post={p} site={site} index={i} /> })),
  }
  return (
    <>
      <PageHero
        crumbs={crumbs}
        eyebrow={dict.blog.eyebrow}
        title={dict.blog.title}
        intro={dict.blog.intro}
        photo="workshop"
        aside={
          latest ? (
            <Link href={href(site.locale, 'blog', latest.slug ?? '')} className={`${heroChip} flex max-w-[18rem] flex-col gap-1 !rounded-ui !py-3 hover:bg-white`}>
              <span className="text-[0.62rem] tracking-[0.12em] text-accent uppercase">{c.latestBadge}</span>
              <span className="line-clamp-2 font-display text-sm leading-snug font-normal">{latest.title}</span>
            </Link>
          ) : undefined
        }
      />
      <section className="py-14 sm:py-20">
        <div className="c-blog container-site">
          <Suspense fallback={<BlogFilterView {...filterProps} />}>
            <BlogFilter {...filterProps} />
          </Suspense>
        </div>
      </section>
    </>
  )
}

/* ───────────────────────── /blog/[slug] ───────────────────────── */

export function PostPage({ site, post, related, crumbs }: Props<'post'>) {
  const { dict } = site
  const c = copyFor(site.locale)
  const date = formatDate(post.publishedAt, site.locale)
  const author = post.author && typeof post.author === 'object' ? post.author : null
  const service = post.relatedService && typeof post.relatedService === 'object' ? post.relatedService : null
  const category = dict.blog.categories[post.category as keyof Dictionary['blog']['categories']]
  const gallery = (post.gallery ?? []).filter(hasMedia)
  const waMessage = fill(dict.whatsapp.post, { title: post.title })
  const wa = whatsappHref(site.settings.whatsappNumber, waMessage)
  const booking = bookingLink(site.settings, site.locale, service?.bookingUrl)
  const minutes = readingMinutes(post.content)

  return (
    <article>
      <WhatsAppMessage message={waMessage} />
      <PageHero
        crumbs={crumbs}
        eyebrow={category}
        title={post.title}
        intro={post.excerpt}
        media={post.cover}
        photo={photoForPost(post.slug)}
      >
        <p className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-white/70">
          {date && (
            <span className="inline-flex items-center gap-2">
              <Icon name="calendar" className="size-4" />
              <time dateTime={post.publishedAt ?? undefined}>{date}</time>
            </span>
          )}
          <span className="inline-flex items-center gap-2">
            <Icon name="clock" className="size-4" />
            {fill(c.readingTime, { n: String(minutes) })}
          </span>
          {author && (
            <span>
              {dict.common.by} <span className="font-semibold text-white">{author.name}</span>
            </span>
          )}
        </p>
      </PageHero>

      <section className="py-14 sm:py-20">
        <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="min-w-0 lg:col-span-8">
            <div className="mx-auto max-w-[44rem]">
              <RichText data={post.content} className="c-prose c-article" />
              {gallery.length > 0 && (
                <div className="mt-14">
                  <h2 className="display-md mb-6 text-ink">{dict.common.gallery}</h2>
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {gallery.map((m) => (
                      <div key={m.id} className="relative aspect-square overflow-hidden rounded-card-sm">
                        <MediaImage media={m} size="card" sizes="(min-width: 640px) 25vw, 50vw" />
                      </div>
                    ))}
                  </div>
                </div>
              )}
              <p className="mt-12">
                <Link href={href(site.locale, 'blog')} className="group inline-flex items-center gap-2 text-sm font-semibold text-ink hover:text-accent">
                  <Icon name="arrow" className="size-4 rotate-180 transition group-hover:-translate-x-0.5" />
                  {dict.common.back}
                </Link>
              </p>
            </div>
          </div>

          <aside className="lg:col-span-4">
            <div className="space-y-4 lg:sticky lg:top-28">
              {author && (
                <div className="flex items-center gap-4 rounded-card bg-surface p-4">
                  <span className="relative size-14 shrink-0 overflow-hidden rounded-full bg-white">
                    {hasPhoto(author.photo, photoForPerson(author.name)) ? (
                      <Photo media={author.photo} demo={photoForPerson(author.name)} size="thumb" sizes="56px" />
                    ) : (
                      <InitialsAvatar name={author.name} className="size-full text-lg" />
                    )}
                  </span>
                  <span>
                    <span className="block text-xs text-muted">{dict.common.by}</span>
                    <span className="block font-semibold text-ink">{author.name}</span>
                    <span className="block text-sm text-muted">{author.role}</span>
                  </span>
                </div>
              )}
              <div className="on-dark rounded-card bg-ink p-7 text-white">
                <p className="font-display text-xl leading-tight">{c.articleHelpTitle}</p>
                <p className="mt-3 text-sm leading-relaxed text-white/70">{c.articleHelpText}</p>
                <div className="mt-6 flex flex-col gap-2.5">
                  {wa && (
                    <ButtonLink link={{ href: wa, external: true, kind: 'whatsapp' }} label={c.askWhatsApp} variant="whatsapp" className="[&>span:first-child]:flex-1" />
                  )}
                  <ButtonLink link={booking} label={service ? dict.common.bookThisService : dict.nav.book} variant="glass" className="[&>span:first-child]:flex-1" />
                </div>
              </div>
              {service && (
                <div>
                  <p className="mb-3 px-1 text-xs font-semibold tracking-[0.12em] text-muted uppercase">{c.relatedService}</p>
                  <div className="flex aspect-[16/10]">
                    <ServiceTile service={service} locale={site.locale} className="w-full" sizes="(min-width: 1024px) 30vw, 100vw" />
                  </div>
                </div>
              )}
            </div>
          </aside>
        </div>
      </section>

      {related.length > 0 && (
        <CSection theme="mist">
          <div className="container-site">
            <CHead eyebrow={dict.blog.eyebrow} title={c.keepReading} aside={<ButtonLink link={{ href: href(site.locale, 'blog'), external: false, kind: 'internal' }} label={c.allPosts} variant="outline" />} />
            <div className={`grid gap-4 ${related.length === 2 ? 'lg:grid-cols-2' : 'sm:grid-cols-2 lg:grid-cols-3'}`}>
              {related.map((p, i) => (
                <div key={p.id} {...reveal('up', i, 80)} className="flex [&_.c-post]:bg-white">
                  <PostCardC post={p} site={site} index={i + 1} compact={related.length <= 2} />
                </div>
              ))}
            </div>
          </div>
        </CSection>
      )}
    </article>
  )
}

/* ───────────────────────── /contacto ───────────────────────── */

export function ContactPage({ site, services, crumbs }: Props<'contact'>) {
  const { dict, settings, booking } = site
  const ct = dict.contact
  const wa = whatsappHref(settings.whatsappNumber, site.whatsappMessage)
  const options = [
    { icon: 'calendar', title: ct.optionBook, text: ct.optionBookText, link: booking, label: dict.nav.book },
    {
      icon: 'talent',
      title: ct.optionTalk,
      text: ct.optionTalkText,
      link: { href: '#mensaje', external: false, kind: 'internal' as const },
      label: ct.formTitle,
    },
    ...(wa
      ? [
          {
            icon: 'whatsapp',
            title: ct.optionWhatsApp,
            text: ct.optionWhatsAppText,
            link: { href: wa, external: true, kind: 'whatsapp' as const },
            label: 'WhatsApp',
          },
        ]
      : []),
  ]

  return (
    <>
      <PageHero
        crumbs={crumbs}
        eyebrow={ct.eyebrow}
        title={ct.title}
        intro={ct.intro}
        photo="office-corridor"
        aside={<OfficeStatus t={dict.tools} locale={site.locale} className={heroChip} />}
      />

      <section className="py-10 sm:py-14">
        <div className="container-site grid gap-4 md:grid-cols-3">
          {options.map((o, i) => {
            const accent = i === 0
            return (
              <div
                key={o.title}
                {...reveal('up', i, 90)}
                className={`flex min-h-[270px] flex-col rounded-card p-6 sm:p-7 ${accent ? 'on-dark bg-accent text-white' : 'bg-surface'}`}
              >
                <span
                  className={`grid size-12 place-items-center rounded-dot ${
                    accent ? 'bg-white text-accent' : o.icon === 'whatsapp' ? 'bg-[#e9f9ef] text-[#128c4a]' : 'bg-white text-accent'
                  }`}
                >
                  <Icon name={o.icon} className="size-5" />
                </span>
                <h2 className={`mt-8 font-display text-[1.4rem] leading-tight ${accent ? 'text-white' : 'text-ink'}`}>{o.title}</h2>
                <p className={`mt-2 mb-8 text-sm leading-relaxed ${accent ? 'text-white/90' : 'text-muted'}`}>{o.text}</p>
                <ButtonLink
                  link={o.link}
                  label={o.label}
                  variant={accent ? 'light' : o.link.kind === 'whatsapp' ? 'whatsapp' : 'outline'}
                  className="mt-auto"
                />
              </div>
            )
          })}
        </div>
      </section>

      <CSection theme="mist">
        <div className="container-site">
          <CHead eyebrow={ct.whatsapp} title={ct.departmentsTitle} intro={ct.departmentsIntro} />
          <DepartmentCards site={site} action="whatsapp" all />
        </div>
      </CSection>

      <section id="mensaje" className="scroll-mt-28 py-16 sm:py-24">
        <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <Eyebrow>{ct.optionTalk}</Eyebrow>
            <h2 className="display-lg mt-5 mb-10 text-ink">{ct.formTitle}</h2>
            <ContactForm locale={site.locale} labels={ct.form} services={services.map((s) => s.title)} privacyHref={href(site.locale, 'privacidad')} />
          </div>

          <aside className="space-y-4 lg:col-span-5">
            <div className="on-dark overflow-hidden rounded-card bg-ink p-2.5 text-white">
              <div className="relative aspect-[16/9] overflow-hidden rounded-[18px]">
                <Photo demo="office-view" sizes="(min-width: 1024px) 40vw, 100vw" />
                <OfficeStatus
                  t={dict.tools}
                  locale={site.locale}
                  className="absolute bottom-3 left-3 rounded-dot bg-white/90 px-3 py-1.5 text-[0.7rem] font-medium text-ink backdrop-blur"
                />
              </div>
              <div className="p-5 sm:p-6">
                <p className="pill-label-dark">{ct.infoTitle}</p>
                <p className="mt-5 font-display text-xl leading-snug">{settings.officeName || ct.mainOffice}</p>
                <div className="mt-6 space-y-4 text-sm text-white/75">
                  {settings.address && (
                    <div className="flex gap-3">
                      <Icon name="pin" className="mt-0.5 size-4.5 shrink-0 text-white" />
                      <div>
                        <p className="sr-only">{ct.address}</p>
                        <p className="whitespace-pre-line leading-relaxed">{settings.address}</p>
                        {settings.mapsUrl && (
                          <a
                            href={settings.mapsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-3 inline-flex items-center gap-1.5 rounded-dot bg-white/10 px-3 py-1.5 text-xs font-semibold text-white ring-1 ring-white/15 hover:bg-white/20"
                          >
                            {ct.howToArrive}
                            <Icon name="arrowUpRight" className="size-3.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  )}
                  {settings.phones && settings.phones.length > 0 && (
                    <div className="flex gap-3">
                      <Icon name="phone" className="mt-0.5 size-4.5 shrink-0 text-white" />
                      <div>
                        <p className="sr-only">{ct.phone}</p>
                        {settings.phones.map((p) => (
                          <p key={p.id ?? p.number}>
                            <a href={`tel:${p.number.replace(/[^\d+]/g, '')}`} className="inline-block py-1 hover:text-white">
                              {p.number}
                            </a>
                          </p>
                        ))}
                      </div>
                    </div>
                  )}
                  {settings.email && (
                    <div className="flex gap-3">
                      <Icon name="mail" className="mt-0.5 size-4.5 shrink-0 text-white" />
                      <div>
                        <p className="sr-only">{ct.email}</p>
                        <p>
                          <a href={`mailto:${settings.email}`} className="[overflow-wrap:anywhere] hover:text-white">
                            {settings.email}
                          </a>
                        </p>
                      </div>
                    </div>
                  )}
                  <div className="flex gap-3">
                    <Icon name="clock" className="mt-0.5 size-4.5 shrink-0 text-white" />
                    <div>
                      <p className="sr-only">{ct.hours}</p>
                      <p>{settings.hours || dict.tools.officeHours}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {settings.offices && settings.offices.length > 0 && (
              <div className="rounded-card bg-surface p-6 sm:p-7">
                <p className="pill-label">{ct.regionalTitle}</p>
                <ul className="mt-5 space-y-2">
                  {settings.offices.map((o, i) => (
                    <li key={o.id ?? i} className="rounded-ui bg-white p-4">
                      <p className="flex flex-wrap items-center gap-2 font-display text-lg text-ink">
                        <span
                          aria-hidden
                          className={`size-2 rounded-full ${o.status === 'soon' ? 'bg-[#f59e0b]' : o.status === 'international' ? 'bg-accent' : 'bg-[#22c55e]'}`}
                        />
                        {o.name}
                        {o.status === 'soon' && (
                          <span className="rounded-dot bg-accent-soft px-2.5 py-0.5 font-sans text-[0.62rem] font-semibold text-accent uppercase">{ct.soon}</span>
                        )}
                        {o.status === 'international' && (
                          <span className="rounded-dot bg-surface px-2.5 py-0.5 font-sans text-[0.62rem] font-semibold text-muted uppercase">{ct.international}</span>
                        )}
                      </p>
                      {o.text && <p className="mt-1.5 text-sm leading-relaxed text-muted">{o.text}</p>}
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
