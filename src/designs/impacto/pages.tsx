// Páginas fijas de A · Impacto: servicios, ficha de servicio, equipo, blog, artículo y contacto.
import Link from 'next/link'
import { Suspense } from 'react'
import { fill, href } from '@/i18n'
import { bookingLink, whatsappHref } from '@/lib/links'
import { getServices } from '@/lib/payload'
import { Icon } from '@/components/Icon'
import { MediaImage, hasMedia } from '@/components/Media'
import { Photo, hasPhoto } from '@/components/Photo'
import { RichText } from '@/components/RichText'
import { WhatsAppMessage } from '@/components/WhatsApp'
import { OfficeStatus } from '@/components/live/OfficeStatus'
import { reveal } from '@/components/motion/reveal'
import { ContactForm } from '@/app/(frontend)/[locale]/contacto/ContactForm'
import { photoForPost, photoForService } from '@/lib/demo-photos'
import type { Service } from '@/payload-types'
import type { Site } from '@/lib/site'
import type { PageOverrides } from '../types'
import { BlogFeed, BlogFeedView } from './BlogFeed'
import {
  AreaList,
  AreaStrip,
  BookButtons,
  DepartmentTiles,
  FaqList,
  FeaturedPost,
  PageCta,
  PageHero,
  PostTile,
  ServiceTile,
  TeamTile,
  postCategory,
} from './cards'
import { copyFor } from './copy'
import { ArrowLink, Band, Btn, Dots, Heading, Hl, Label, pad2 } from './ui'

type P<K extends keyof PageOverrides> = Parameters<NonNullable<PageOverrides[K]>>[0]

/* ═════════════════════════════ /servicios ═════════════════════════════ */

function ServiceBigTile({ service, site, index }: { service: Service; site: Site; index: number }) {
  const c = copyFor(site.locale)
  return (
    <Link
      href={href(site.locale, 'servicios', service.slug ?? '')}
      {...reveal('up', index % 2, 100)}
      className="group relative isolate block min-h-[400px] overflow-hidden bg-[#0a1a6e] text-white sm:min-h-[460px]"
    >
      <Photo
        media={service.image}
        demo={photoForService(service.slug)}
        size="wide"
        sizes="(min-width: 768px) 50vw, 100vw"
        className="transition duration-700 ease-out group-hover:scale-[1.05]"
      />
      <span aria-hidden className="absolute inset-0 bg-gradient-to-b from-ink/40 to-transparent to-35%" />
      <span
        aria-hidden
        className="imp-cut absolute inset-0 bg-gradient-to-tr from-ink via-[#0a1a6e] to-[#11248f] [--a:46%] [--b:24%] [--ha:34%] [--hb:10%]"
      />
      <span className="absolute top-5 left-5 grid size-11 place-items-center bg-ink/70 backdrop-blur-sm sm:top-6 sm:left-6">
        <Icon name={service.icon ?? 'shield'} className="size-5" />
      </span>
      <span aria-hidden className="imp-display absolute top-4 right-5 text-[3.25rem] leading-none text-white/30 sm:top-5 sm:right-6 sm:text-[4rem]">
        {pad2(index + 1)}
      </span>
      <span className="absolute inset-x-0 bottom-0 block p-6 sm:p-9">
        <h2 className="imp-display text-[1.55rem] leading-[1] sm:text-[2.1rem]">{service.title}</h2>
        {service.summary && <span className="mt-3 line-clamp-3 block max-w-md text-sm leading-relaxed text-white/75">{service.summary}</span>}
        <span className="mt-6 inline-flex items-center gap-2 border-b-2 border-accent pb-1.5 text-[0.66rem] font-extrabold tracking-[0.16em] uppercase">
          {c.viewArea}
          <Icon name="arrowUpRight" className="size-4 transition duration-300 group-hover:rotate-45" strokeWidth={2.2} />
        </span>
      </span>
    </Link>
  )
}

export function ServicesPage({ site, services, crumbs }: P<'services'>) {
  const { dict } = site
  const c = copyFor(site.locale)
  const wa = whatsappHref(site.settings.whatsappNumber, site.whatsappMessage)
  return (
    <>
      <PageHero crumbs={crumbs} eyebrow={dict.services.eyebrow} title={dict.services.title} intro={dict.services.intro} demo="meeting-laptops">
        <BookButtons booking={site.booking} wa={wa} bookLabel={dict.nav.book} waLabel="WhatsApp" />
      </PageHero>

      <Band tone="white" pad="py-14 sm:py-20">
        <div className="container-site">
          {services.length ? (
            <div className="grid gap-2 sm:gap-3 md:grid-cols-2">
              {services.map((s, i) => (
                <ServiceBigTile key={s.id} service={s} site={site} index={i} />
              ))}
              {services.length % 2 === 1 && (
                <div
                  {...reveal('up', 1, 100)}
                  className="imp-dark imp-on-blue on-dark relative isolate flex min-h-[400px] flex-col overflow-hidden bg-accent p-7 text-white sm:min-h-[460px] sm:p-10"
                >
                  <Dots className="imp-fade-dots -top-8 -right-8 h-72 w-72 text-white/25" />
                  <Label dark>{dict.contact.optionBook}</Label>
                  <p className="imp-display relative mt-8 text-[2rem] sm:text-[2.8rem]">
                    <Hl text={c.servicesCtaTitle} />
                  </p>
                  <p className="relative mt-5 max-w-sm text-base leading-relaxed text-white/85">{c.servicesCtaText}</p>
                  <BookButtons booking={site.booking} wa={wa} bookLabel={dict.nav.book} waLabel="WhatsApp" onBlue className="relative mt-auto pt-10" />
                </div>
              )}
            </div>
          ) : (
            <p className="text-muted">{dict.services.empty}</p>
          )}
        </div>
      </Band>

      <Band tone="navy" id="agendar">
        <Dots className="imp-fade-dots top-10 -right-10 h-72 w-72 text-[#1aa3ff]/25" />
        <div className="container-site relative">
          <Heading eyebrow={dict.contact.optionBook} title={dict.contact.optionBookText} dark />
          <DepartmentTiles site={site} action="booking" />
        </div>
      </Band>
    </>
  )
}

/* ═════════════════════════════ /servicios/[slug] ═════════════════════════════ */

export async function ServicePage({ site, service, crumbs }: P<'service'>) {
  const { dict, settings } = site
  const c = copyFor(site.locale)
  const waMessage = service.whatsappMessage || fill(dict.whatsapp.service, { service: service.title })
  const wa = whatsappHref(settings.whatsappNumber, waMessage)
  const booking = bookingLink(settings, site.locale, service.bookingUrl)
  const current = href(site.locale, 'servicios', service.slug ?? '')
  const links = site.serviceLinks
  const i = links.findIndex((l) => l.href === current)
  const all = await getServices(site.locale)
  const pos = all.findIndex((s) => s.id === service.id)
  const others = all.length > 1 ? [1, 2, 3].map((k) => all[(Math.max(pos, 0) + k) % all.length]).filter((s, k, arr) => s.id !== service.id && arr.indexOf(s) === k) : []
  const prev = i >= 0 && links.length > 1 ? links[(i - 1 + links.length) % links.length] : null
  const next = i >= 0 && links.length > 1 ? links[(i + 1) % links.length] : null
  const hasBody = Boolean((service.body as { root?: { children?: unknown[] } } | null)?.root?.children?.length)
  const eyebrow = i >= 0 ? `${pad2(i + 1)} / ${pad2(links.length)} · ${dict.common.serviceAreas}` : dict.common.serviceAreas

  return (
    <>
      <WhatsAppMessage message={waMessage} />
      <PageHero crumbs={crumbs} eyebrow={eyebrow} title={service.title} intro={service.summary} media={service.image} demo={photoForService(service.slug)}>
        <BookButtons booking={booking} wa={wa} bookLabel={dict.common.bookThisService} waLabel="WhatsApp" />
      </PageHero>

      <div className="lg:hidden">
        <AreaStrip site={site} current={current} label={dict.common.serviceAreas} />
      </div>

      <Band tone="white" pad="py-14 sm:py-24">
        <div className="container-site grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-8">
            {hasBody && (
              <div {...reveal('up')}>
                <RichText data={service.body} className="imp-lead" />
              </div>
            )}

            {service.features && service.features.length > 0 && (
              <div className={hasBody ? 'mt-16' : ''}>
                <Label>{dict.common.whatWeDo}</Label>
                <ul className="mt-8 grid gap-x-8 gap-y-7 sm:grid-cols-2">
                  {service.features.map((f, k) => (
                    <li key={f.id ?? k} {...reveal('up', k, 60)} className="border-t-2 border-ink pt-4">
                      <span className="text-[0.66rem] font-extrabold tracking-[0.2em] text-accent">{pad2(k + 1)}</span>
                      <p className="mt-2 text-[1.02rem] leading-snug font-bold text-ink">{f.text}</p>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {service.faq && service.faq.length > 0 && (
              <div className="mt-20">
                <Label>{dict.common.faq}</Label>
                <h2 className="imp-display mt-6 mb-8 text-[1.9rem] sm:text-[2.6rem]">{service.title}</h2>
                <FaqList items={service.faq} />
              </div>
            )}
          </div>

          <aside className="lg:col-span-4">
            <div className="space-y-3 lg:sticky lg:top-28">
              <div className="imp-dark imp-on-blue on-dark relative isolate overflow-hidden bg-accent p-7 text-white sm:p-8">
                <Dots className="-top-6 -right-6 h-40 w-40 text-white/20 [mask-image:linear-gradient(225deg,#000,transparent_75%)]" />
                <Label dark>{dict.contact.optionBook}</Label>
                <p className="imp-display relative mt-6 text-[1.6rem] leading-[1] sm:text-[1.9rem]">{dict.common.bookThisService}</p>
                <p className="relative mt-4 text-sm leading-relaxed text-white/85">{dict.contact.optionBookText}</p>
                <div className="relative mt-7 grid gap-2">
                  <Btn link={booking} label={dict.nav.book} variant="white" className="w-full !justify-between" />
                  {wa && <Btn link={{ href: wa, external: true, kind: 'whatsapp' }} label={dict.common.writeWhatsApp} variant="ghost" className="w-full" />}
                </div>
              </div>
              <div className="hidden lg:block">
                <AreaList site={site} current={current} title={dict.common.serviceAreas} />
              </div>
            </div>
          </aside>
        </div>
      </Band>

      {prev && next && (
        <nav aria-label={`${dict.common.prevArea} / ${dict.common.nextArea}`} className="grid sm:grid-cols-2">
          <Link href={prev.href} className="group imp-dark relative isolate overflow-hidden bg-ink px-5 py-12 text-white sm:px-10 sm:py-16 lg:px-14">
            <span aria-hidden className="imp-cut absolute inset-0 -z-10 bg-[#0a1a6e] [--a:100%] [--b:100%] [--ha:0%] [--hb:0%]" />
            <span className="flex items-center gap-2 text-[0.64rem] font-extrabold tracking-[0.2em] text-[#1aa3ff] uppercase">
              <Icon name="arrow" className="size-4 rotate-180" strokeWidth={2.2} />
              {dict.common.prevArea}
            </span>
            <span className="imp-display mt-4 block text-[1.5rem] leading-[1] sm:text-[2.2rem]">{prev.label}</span>
          </Link>
          <Link href={next.href} className="group imp-dark imp-on-blue relative isolate overflow-hidden bg-accent px-5 py-12 text-right text-white sm:px-10 sm:py-16 lg:px-14">
            <span aria-hidden className="imp-cut absolute inset-0 -z-10 bg-ink [--a:100%] [--b:100%] [--ha:0%] [--hb:0%]" />
            <span className="flex items-center justify-end gap-2 text-[0.64rem] font-extrabold tracking-[0.2em] uppercase">
              {dict.common.nextArea}
              <Icon name="arrow" className="size-4" strokeWidth={2.2} />
            </span>
            <span className="imp-display mt-4 block text-[1.5rem] leading-[1] sm:text-[2.2rem]">{next.label}</span>
          </Link>
        </nav>
      )}

      {others.length > 0 && (
        <Band tone="mist">
          <div className="container-site">
            <Heading
              eyebrow={c.otherAreas}
              title={c.otherAreasTitle}
              aside={<ArrowLink href={href(site.locale, 'servicios')} label={dict.common.allServices} />}
            />
            <div className="grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-3">
              {others.map((s, k) => (
                <div key={s.id} {...reveal('zoom', k, 70)} className={k === 2 ? 'hidden lg:block' : ''}>
                  <ServiceTile service={s} locale={site.locale} index={all.indexOf(s)} sizes="(min-width: 1024px) 33vw, 50vw" />
                </div>
              ))}
            </div>
          </div>
        </Band>
      )}
    </>
  )
}

/* ═════════════════════════════ /equipo ═════════════════════════════ */

export function TeamPage({ site, groups, crumbs }: P<'team'>) {
  const { dict } = site
  const c = copyFor(site.locale)
  const withPeople = groups.filter((g) => g.people.length > 0)
  const onlyText = groups.filter((g) => g.people.length === 0 && g.group?.description)
  return (
    <>
      <PageHero crumbs={crumbs} eyebrow={dict.team.badge} title={dict.team.title} intro={dict.team.intro} demo="kickoff-room" />

      <Band tone="white">
        <div className="container-site space-y-16 sm:space-y-20">
          {groups.length === 0 && <p className="text-muted">{dict.team.empty}</p>}
          {withPeople.map(({ group, people }, gi) => (
            <section
              key={group?.id ?? 'none'}
              aria-label={group?.name ?? dict.team.eyebrow}
              className="grid gap-8 border-t-2 border-ink pt-8 lg:grid-cols-12 lg:gap-12"
            >
              <div className="lg:col-span-4" {...reveal('up')}>
                <div className="lg:sticky lg:top-32">
                  <span className="text-[0.7rem] font-extrabold tracking-[0.2em] text-accent">{pad2(gi + 1)}</span>
                  {group && <h2 className="imp-display mt-3 text-[1.9rem] sm:text-[2.4rem]">{group.name}</h2>}
                  {group?.description && <p className="mt-4 text-[0.95rem] leading-relaxed text-muted">{group.description}</p>}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3 lg:col-span-8">
                {people.map((p, k) => (
                  <TeamTile key={p.id} person={p} dict={dict} full index={k} />
                ))}
              </div>
            </section>
          ))}
        </div>
      </Band>

      {onlyText.length > 0 && (
        <Band tone="navy">
          <Dots className="imp-fade-dots top-10 -right-10 h-72 w-72 text-[#1aa3ff]/25" />
          <div className="container-site relative">
            <Heading eyebrow={c.moreTeams} title={c.moreTeamsTitle} dark />
            <div className="grid gap-2 sm:grid-cols-2 sm:gap-3 lg:grid-cols-3">
              {onlyText.map(({ group }, k) => (
                <article key={group!.id} {...reveal('up', k, 70)} className="relative flex min-h-[230px] flex-col bg-[#0a1a6e] p-7 sm:p-8">
                  <span className="text-[0.66rem] font-extrabold tracking-[0.2em] text-[#1aa3ff]">{pad2(withPeople.length + k + 1)}</span>
                  <h3 className="imp-display mt-4 text-[1.35rem] leading-[1.02]">{group!.name}</h3>
                  <p className="mt-auto pt-6 text-sm leading-relaxed text-white/70">{group!.description}</p>
                </article>
              ))}
            </div>
          </div>
        </Band>
      )}

      <PageCta site={site} title={c.teamCtaTitle} text={c.teamCtaText} label={dict.contact.optionBook} />
    </>
  )
}

/* ═════════════════════════════ /blog ═════════════════════════════ */

const blogCategories = ['all', 'noticias', 'articulos', 'actividades'] as const

export function BlogPage({ site, posts, crumbs }: P<'blog'>) {
  const { dict } = site
  const feed = {
    label: dict.blog.eyebrow,
    empty: dict.blog.empty,
    categories: blogCategories.map((value) => ({ value, label: dict.blog.categories[value] })),
    items: posts.map((p, i) => ({
      id: p.id,
      category: p.category,
      tile: <PostTile post={p} site={site} index={i} />,
      featured: <FeaturedPost post={p} site={site} label={dict.blog.latest} />,
    })),
  }
  return (
    <>
      <PageHero crumbs={crumbs} eyebrow={dict.blog.eyebrow} title={dict.blog.title} intro={dict.blog.intro} demo="laptop-pen" />
      <Band tone="white" pad="py-12 sm:py-20">
        <div className="container-site">
          <Suspense fallback={<BlogFeedView {...feed} />}>
            <BlogFeed {...feed} />
          </Suspense>
        </div>
      </Band>
    </>
  )
}

/* ═════════════════════════════ /blog/[slug] ═════════════════════════════ */

export function PostPage({ site, post, related, crumbs }: P<'post'>) {
  const { dict, settings } = site
  const c = copyFor(site.locale)
  const date = post.publishedAt
    ? new Intl.DateTimeFormat(site.locale, { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(post.publishedAt))
    : null
  const author = post.author && typeof post.author === 'object' ? post.author : null
  const service = post.relatedService && typeof post.relatedService === 'object' ? post.relatedService : null
  const category = postCategory(post, dict)
  const gallery = (post.gallery ?? []).filter(hasMedia)
  const cover = photoForPost(post.slug)
  const waMessage = fill(dict.whatsapp.post, { title: post.title })
  const wa = whatsappHref(settings.whatsappNumber, waMessage)
  const booking = service ? bookingLink(settings, site.locale, service.bookingUrl) : site.booking

  return (
    <article>
      <WhatsAppMessage message={waMessage} />
      <PageHero crumbs={crumbs} eyebrow={category} title={post.title} intro={post.excerpt} size="md">
        <p className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[0.64rem] font-bold tracking-[0.16em] text-white/70 uppercase">
          {date && (
            <span>
              {dict.common.publishedOn} <time dateTime={post.publishedAt ?? undefined} className="text-white">{date}</time>
            </span>
          )}
          {author && (
            <>
              <span aria-hidden className="h-3 w-1 -skew-x-[20deg] bg-accent" />
              <span>
                {dict.common.by} <span className="text-white">{author.name}</span>
              </span>
            </>
          )}
        </p>
      </PageHero>

      {hasPhoto(post.cover, cover) && (
        <div className="bg-[linear-gradient(to_bottom,#030823_50%,#fff_50%)]">
          <div className="container-site">
            <div className="imp-dogear relative aspect-[16/9] overflow-hidden bg-[#0a1a6e] sm:aspect-[16/7]">
              <Photo media={post.cover} demo={cover} size="wide" priority sizes="(min-width: 1280px) 1200px, 100vw" className="imp-wipe" />
            </div>
          </div>
        </div>
      )}

      <div className="container-site grid gap-14 py-14 sm:py-20 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-8">
          <RichText data={post.content} className="imp-lead" />

          {gallery.length > 0 && (
            <div className="mt-14">
              <Label>{dict.common.gallery}</Label>
              <div className="mt-6 grid grid-cols-2 gap-1.5 sm:grid-cols-3">
                {gallery.map((m) => (
                  <div key={m.id} className="relative aspect-square overflow-hidden">
                    <MediaImage media={m} size="card" sizes="(min-width: 640px) 25vw, 50vw" />
                  </div>
                ))}
              </div>
            </div>
          )}

          <p className="mt-14 border-t border-ink/15 pt-6">
            <Link href={href(site.locale, 'blog')} className="inline-flex items-center gap-2 text-[0.68rem] font-extrabold tracking-[0.16em] text-ink uppercase hover:text-accent">
              <Icon name="arrow" className="size-4 rotate-180" strokeWidth={2.2} />
              {dict.common.back}
            </Link>
          </p>
        </div>

        <aside className="lg:col-span-4">
          <div className="space-y-3 lg:sticky lg:top-28">
            <div className="imp-dark imp-on-blue on-dark relative isolate overflow-hidden bg-accent p-7 text-white sm:p-8">
              <Dots className="-top-6 -right-6 h-40 w-40 text-white/20 [mask-image:linear-gradient(225deg,#000,transparent_75%)]" />
              <Label dark>{service ? service.title : dict.contact.optionBook}</Label>
              <p className="imp-display relative mt-6 text-[1.6rem] leading-[1] sm:text-[1.85rem]">
                {service ? dict.common.bookThisService : dict.contact.optionTalk}
              </p>
              <p className="relative mt-4 text-sm leading-relaxed text-white/85">{service?.summary ?? dict.contact.optionTalkText}</p>
              <div className="relative mt-7 grid gap-2">
                <Btn link={booking} label={dict.nav.book} variant="white" className="w-full !justify-between" />
                {wa && <Btn link={{ href: wa, external: true, kind: 'whatsapp' }} label={dict.common.writeWhatsApp} variant="ghost" className="w-full" />}
              </div>
              {service && (
                <Link
                  href={href(site.locale, 'servicios', service.slug ?? '')}
                  className="relative mt-6 inline-flex items-center gap-2 border-b-2 border-white/60 pb-1 text-[0.64rem] font-extrabold tracking-[0.16em] uppercase hover:border-white"
                >
                  {c.viewArea}
                  <Icon name="arrowUpRight" className="size-3.5" strokeWidth={2.4} />
                </Link>
              )}
            </div>
            {author && (
              <div className="flex items-center gap-4 bg-ink p-5 text-white">
                <span className="imp-display grid size-12 shrink-0 place-items-center bg-[#0a1a6e] text-sm">
                  {author.name
                    .split(/\s+/)
                    .slice(0, 2)
                    .map((p) => p[0])
                    .join('')}
                </span>
                <span>
                  <span className="imp-display block text-[0.95rem]">{author.name}</span>
                  <span className="mt-1 block text-[0.6rem] font-bold tracking-[0.16em] text-[#8fd0ff] uppercase">{author.role}</span>
                </span>
              </div>
            )}
          </div>
        </aside>
      </div>

      {related.length > 0 && (
        <Band tone="mist">
          <div className="container-site">
            <Heading eyebrow={c.related} title={c.relatedTitle} aside={<ArrowLink href={href(site.locale, 'blog')} label={dict.common.viewAll} />} />
            <div className={`grid gap-3 sm:grid-cols-2 ${related.length > 2 ? 'lg:grid-cols-3' : ''}`}>
              {related.map((p, i) => (
                <div key={p.id} {...reveal('up', i, 90)} className={i === 2 ? 'sm:hidden lg:block' : ''}>
                  <PostTile post={p} site={site} index={i} />
                </div>
              ))}
            </div>
          </div>
        </Band>
      )}
    </article>
  )
}

/* ═════════════════════════════ /contacto ═════════════════════════════ */

export function ContactPage({ site, services, crumbs }: P<'contact'>) {
  const { dict, settings, booking } = site
  const c = dict.contact
  const wa = whatsappHref(settings.whatsappNumber, site.whatsappMessage)
  const options = [
    { icon: 'calendar', title: c.optionBook, text: c.optionBookText, link: booking, label: dict.nav.book },
    { icon: 'talent', title: c.optionTalk, text: c.optionTalkText, link: { href: '#mensaje', external: false, kind: 'internal' as const }, label: c.formTitle },
    ...(wa
      ? [{ icon: 'whatsapp', title: c.optionWhatsApp, text: c.optionWhatsAppText, link: { href: wa, external: true, kind: 'whatsapp' as const }, label: 'WhatsApp' }]
      : []),
  ]
  const tones = ['imp-dark imp-on-blue on-dark bg-accent text-white', 'imp-dark on-dark bg-[#0a1a6e] text-white', 'bg-[#f1f4fb] text-ink']

  return (
    <>
      <PageHero crumbs={crumbs} eyebrow={c.eyebrow} title={c.title} intro={c.intro} demo="office-corridor">
        <OfficeStatus
          t={dict.tools}
          locale={site.locale}
          className="border border-white/15 px-3.5 py-2.5 text-[0.62rem] font-bold tracking-[0.14em] text-white/85 uppercase"
        />
      </PageHero>

      <Band tone="white" pad="py-14 sm:py-20">
        <div className="container-site grid gap-2 md:grid-cols-3 md:gap-0">
          {options.map((o, i) => {
            const dark = i < 2
            return (
              <div key={o.title} {...reveal('up', i, 90)} className={`relative isolate flex min-h-[300px] flex-col overflow-hidden p-7 sm:p-9 ${tones[i] ?? tones[2]}`}>
                <span className={`grid size-12 place-items-center ${i === 0 ? 'bg-white text-accent' : i === 1 ? 'bg-accent text-white' : 'bg-ink text-white'}`}>
                  <Icon name={o.icon} className="size-5" />
                </span>
                <h2 className="imp-display mt-8 text-[1.5rem] leading-[1.02] sm:text-[1.7rem]">{o.title}</h2>
                <p className={`mt-3 mb-8 text-sm leading-relaxed ${dark ? 'text-white/80' : 'text-muted'}`}>{o.text}</p>
                <Btn link={o.link} label={o.label} variant={i === 0 ? 'white' : i === 1 ? 'ghost' : 'navy'} className="mt-auto self-start" />
              </div>
            )
          })}
        </div>
      </Band>

      <Band tone="navy">
        <Dots className="imp-fade-dots top-10 -right-10 h-72 w-72 text-[#1aa3ff]/25" />
        <div className="container-site relative">
          <Heading eyebrow={c.departmentsTitle} title={c.departmentsIntro} dark />
          <DepartmentTiles site={site} action="whatsapp" all />
        </div>
      </Band>

      <Band tone="white" id="mensaje" className="scroll-mt-20">
        <div className="container-site grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <Label>{c.optionTalk}</Label>
            <h2 className="imp-display mt-6 mb-10 text-[2.05rem] sm:text-5xl">{c.formTitle}</h2>
            <ContactForm locale={site.locale} labels={c.form} services={services.map((s) => s.title)} privacyHref={href(site.locale, 'privacidad')} />
          </div>

          <aside className="space-y-3 lg:col-span-5">
            <div className="imp-dark on-dark relative isolate overflow-hidden bg-ink p-7 text-white sm:p-9">
              <Dots className="-top-6 -right-6 h-40 w-40 text-[#1aa3ff]/25 [mask-image:linear-gradient(225deg,#000,transparent_75%)]" />
              <Label dark>{c.infoTitle}</Label>
              <p className="imp-display relative mt-6 text-[1.35rem] leading-[1.05]">{settings.officeName || c.mainOffice}</p>
              <OfficeStatus t={dict.tools} locale={site.locale} className="relative mt-4 text-[0.62rem] font-bold tracking-[0.14em] text-white/80 uppercase" />
              <dl className="relative mt-7 space-y-5 border-t border-white/10 pt-7 text-sm text-white/75">
                {settings.address && (
                  <div className="flex gap-4">
                    <Icon name="pin" className="mt-0.5 size-4.5 shrink-0 text-[#1aa3ff]" />
                    <div>
                      <dt className="sr-only">{c.address}</dt>
                      <dd className="leading-relaxed whitespace-pre-line">{settings.address}</dd>
                      {settings.mapsUrl && (
                        <a
                          href={settings.mapsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-3 inline-flex items-center gap-1.5 border-b border-white/50 pb-0.5 text-[0.64rem] font-extrabold tracking-[0.16em] text-white uppercase hover:border-white"
                        >
                          {c.howToArrive}
                          <Icon name="arrowUpRight" className="size-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                )}
                {settings.phones && settings.phones.length > 0 && (
                  <div className="flex gap-4">
                    <Icon name="phone" className="mt-0.5 size-4.5 shrink-0 text-[#1aa3ff]" />
                    <div>
                      <dt className="sr-only">{c.phone}</dt>
                      {settings.phones.map((p) => (
                        <dd key={p.id ?? p.number}>
                          <a href={`tel:${p.number.replace(/[^\d+]/g, '')}`} className="hover:text-white">
                            {p.number}
                          </a>
                        </dd>
                      ))}
                    </div>
                  </div>
                )}
                {settings.email && (
                  <div className="flex gap-4">
                    <Icon name="mail" className="mt-0.5 size-4.5 shrink-0 text-[#1aa3ff]" />
                    <div>
                      <dt className="sr-only">{c.email}</dt>
                      <dd>
                        <a href={`mailto:${settings.email}`} className="[overflow-wrap:anywhere] hover:text-white">
                          {settings.email}
                        </a>
                      </dd>
                    </div>
                  </div>
                )}
                {settings.hours && (
                  <div className="flex gap-4">
                    <Icon name="clock" className="mt-0.5 size-4.5 shrink-0 text-[#1aa3ff]" />
                    <div>
                      <dt className="sr-only">{c.hours}</dt>
                      <dd>{settings.hours}</dd>
                    </div>
                  </div>
                )}
              </dl>
            </div>

            {settings.offices && settings.offices.length > 0 && (
              <div className="bg-[#f1f4fb] p-7 sm:p-9">
                <Label>{c.regionalTitle}</Label>
                <ul className="mt-6 divide-y divide-ink/10">
                  {settings.offices.map((o, k) => (
                    <li key={o.id ?? k} className="py-5 first:pt-0 last:pb-0">
                      <p className="flex flex-wrap items-center gap-2.5">
                        <span className="imp-display text-[1.05rem]">{o.name}</span>
                        {o.status === 'soon' && (
                          <span className="bg-accent px-2 py-1 text-[0.55rem] font-black tracking-[0.16em] text-white uppercase">{c.soon}</span>
                        )}
                        {o.status === 'international' && (
                          <span className="bg-ink px-2 py-1 text-[0.55rem] font-black tracking-[0.16em] text-white uppercase">{c.international}</span>
                        )}
                      </p>
                      {o.text && <p className="mt-2 text-sm leading-relaxed text-muted">{o.text}</p>}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </Band>
    </>
  )
}
