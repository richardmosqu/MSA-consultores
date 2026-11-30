// Portada de la propuesta D: degradado azul noche → azul, titular condensado que entra palabra por
// palabra, collage "bento" (foto + próximo vencimiento + lo que resolvemos), cifras con conteo, cinta
// de áreas y el panel "¿Qué necesita tu empresa?" montado sobre el borde. En internas, cabecera compacta.
import { ButtonLink } from '@/components/ButtonLink'
import { Icon } from '@/components/Icon'
import { Photo } from '@/components/Photo'
import { deadlineItems } from '@/components/live/deadlines'
import { CountUp } from '@/components/motion/CountUp'
import { Marquee } from '@/components/motion/Marquee'
import { pagePhoto } from '@/lib/demo-photos'
import { bookingLink, resolveLink } from '@/lib/links'
import type { Site } from '@/lib/site'
import { needs } from '../needs'
import { findBlock, needsData, type OverrideProps } from '../shared'
import { copyFor } from './copy'
import { OfficeChip } from './Live'
import { DinamicaNeeds, type NeedItem } from './Needs'
import { PageHero, WordsTitle, heading, linkCtx } from './ui'

// Departamento con el que se agenda cada etapa (por ícono, para que funcione aunque cambie el nombre).
const needIcon: Record<string, string> = { crear: 'legal', dgi: 'tax', crecer: 'finance', equipo: 'talent' }

/** Etapas del explorador con textos en el idioma del sitio y la agenda del área indicada. */
export function needsFor(site: Site): NeedItem[] {
  const c = copyFor(site.locale).needs
  const { services } = needsData(site)
  const departments = site.settings.departments ?? []
  return needs.map((n) => {
    const d = departments.find((x) => x.name === n.department) ?? departments.find((x) => x.icon === needIcon[n.id])
    const link = bookingLink(site.settings, site.locale, d?.bookingUrl)
    const t = c.items[n.id]
    return {
      id: n.id,
      label: t?.label ?? n.label,
      title: t?.title ?? n.title,
      text: t?.text ?? n.text,
      services: n.services.map((s) => services[s]).filter(Boolean),
      department: d?.name ?? n.department,
      booking: { href: link.href, external: link.external },
    }
  })
}

export function NeedsPanel({ site, headingLevel = 2 }: { site: Site; headingLevel?: 2 | 3 }) {
  const c = copyFor(site.locale).needs
  return (
    <DinamicaNeeds
      items={needsFor(site)}
      headingLevel={headingLevel}
      labels={{
        title: c.title,
        intro: c.intro,
        diagnosis: c.diagnosis,
        recommended: c.recommended,
        nextStep: c.nextStep,
        nextStepText: c.nextStepText,
        book: c.book,
      }}
    />
  )
}

export function DinamicaHero({ block, site, blocks, breadcrumbs, page, first }: OverrideProps<'hero'>) {
  const ctx = linkCtx(site)
  const primary = resolveLink(block.primary, ctx)
  const secondary = resolveLink(block.secondary, ctx)
  const large = block.size !== 'compact'
  const stats = findBlock(blocks, 'stats')?.items ?? []
  const copy = copyFor(site.locale)

  const buttons = (primary || secondary) && (
    <div className="mt-9 flex flex-wrap items-center gap-3">
      {primary && <ButtonLink link={primary} label={primary.label || site.dict.nav.book} />}
      {secondary && (
        <ButtonLink
          link={secondary}
          label={secondary.label || (secondary.kind === 'whatsapp' ? 'WhatsApp' : site.dict.common.learnMore)}
          variant="glass"
          arrow={false}
        />
      )}
    </div>
  )

  // ── Internas: banda compacta con foto ──
  if (!large) {
    const lead = stats[0]
    return (
      <PageHero
        crumbs={breadcrumbs}
        eyebrow={block.eyebrow}
        title={block.title}
        intro={block.subtitle}
        media={block.image}
        demo={pagePhoto[page]}
        aside={
          lead ? (
            <span className="dn-chip">
              <span className="font-display text-base leading-none font-bold">{lead.value}</span> {lead.label}
            </span>
          ) : undefined
        }
      >
        {buttons}
      </PageHero>
    )
  }

  // ── Portada ──
  const [next] = deadlineItems(site, 1)
  const urgency = next ? Math.max(6, Math.min(100, 100 - (next.daysLeft / 45) * 100)) : 0

  return (
    <section className="relative">
      <div className="dn-grad on-dark relative overflow-hidden text-white">
        <div aria-hidden className="dn-orbits" />
        <div className="container-site relative pt-28 sm:pt-36">
          <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-14">
            <div className="stagger-in min-w-0">
              <div className="mb-7 flex flex-wrap gap-2">
                <OfficeChip t={site.dict.tools} locale={site.locale} />
                {block.eyebrow && <span className="dn-chip is-glass hidden sm:inline-flex">{block.eyebrow}</span>}
              </div>
              <WordsTitle text={block.title} className={`${heading} text-[3.1rem] sm:text-7xl xl:text-[5.5rem]`} />
              {block.subtitle && <p className="mt-6 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">{block.subtitle}</p>}
              {buttons}
            </div>

            {/* Collage bento */}
            <div className="stagger-in grid gap-3 sm:grid-cols-[1.3fr_1fr]">
              <div className="dn-tile aspect-[4/3] bg-white/5 sm:row-span-2 sm:aspect-auto sm:min-h-[400px]">
                <Photo media={block.image} demo="hero-team" size="wide" priority={first} sizes="(min-width: 1024px) 30vw, (min-width: 640px) 55vw, 100vw" className="ken-burns" />
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#060d2e]/75 via-transparent to-transparent" />
                <p className="absolute right-4 bottom-4 left-4 flex flex-wrap gap-1.5">
                  {copy.highlights.regions.slice(0, 2).map((r) => (
                    <span key={r} className="dn-chip is-glass">
                      <Icon name="pin" className="size-3.5" />
                      {r}
                    </span>
                  ))}
                </p>
              </div>

              {next && (
                <div className="dn-tile dn-glass flex flex-col p-5">
                  <p className="flex items-center justify-between gap-2 text-[0.68rem] font-semibold tracking-[0.14em] text-white/60 uppercase">
                    {copy.nextDeadline}
                    <span className="soft-pulse size-2 rounded-full bg-pop" aria-hidden />
                  </p>
                  <p className="mt-4 flex items-end gap-2">
                    <time dateTime={next.date} className="font-display text-6xl leading-[0.8] font-bold text-pop">
                      {next.day}
                    </time>
                    <span className="pb-0.5 font-display text-xl leading-none font-bold uppercase">{next.month}</span>
                  </p>
                  <p className="mt-3 text-sm leading-snug font-semibold">{next.title}</p>
                  <div className="mt-auto pt-4">
                    <div className="h-1 overflow-hidden rounded-full bg-white/15" aria-hidden>
                      <span className="block h-full rounded-full bg-pop" style={{ width: `${urgency}%` }} />
                    </div>
                    <p className="mt-2 text-xs text-white/60">{next.left}</p>
                  </div>
                </div>
              )}

              <div className="dn-tile hidden bg-pop p-5 text-ink sm:block">
                <p className="text-[0.68rem] font-semibold tracking-[0.14em] uppercase opacity-70">{copy.pillarsTitle}</p>
                <ul className="mt-3 space-y-2 text-[0.85rem] leading-snug font-semibold">
                  {site.dict.brand.pillars.map((p) => (
                    <li key={p} className="flex gap-2">
                      <Icon name="chevron" className="mt-0.5 size-3.5 shrink-0" strokeWidth={2.4} />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {stats.length > 0 && (
            <dl className="mt-12 grid grid-cols-2 gap-3 lg:mt-16 lg:grid-cols-4">
              {stats.slice(0, 4).map((s, i) => (
                <div key={s.id ?? i} className="dn-tile dn-glass flex flex-col p-5 sm:p-6">
                  <dt className="order-2 mt-2 text-sm text-white/60">{s.label}</dt>
                  <dd className="font-display text-[2.6rem] leading-none font-bold whitespace-nowrap sm:text-6xl lg:text-[3.2rem] xl:text-6xl">
                    <CountUp value={s.value} />
                  </dd>
                </div>
              ))}
            </dl>
          )}
        </div>

        {site.serviceLinks.length > 0 && (
          <div className="relative mt-12 border-y border-white/10 py-5 sm:mt-16 sm:py-6">
            <Marquee speed={55} gap="2.5rem">
              {site.serviceLinks.map((s) => (
                <span key={s.href} className="flex items-center gap-10 font-display text-3xl leading-none font-bold whitespace-nowrap text-white/85 uppercase sm:text-[2.6rem]">
                  {s.label}
                  <span className="dn-ticker-sep" aria-hidden />
                </span>
              ))}
            </Marquee>
          </div>
        )}
        <div className="h-24 sm:h-32" aria-hidden />
      </div>

      <div id="necesidades" className="relative -mt-24 scroll-mt-28 sm:-mt-32">
        <div className="container-site">
          <NeedsPanel site={site} />
        </div>
      </div>
    </section>
  )
}
