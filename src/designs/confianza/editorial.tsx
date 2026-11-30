// Propuesta C · Confianza — bloques editoriales: contenido, imagen y texto, características
// (sectores, misión y visión, valores, vida en MSA), línea de tiempo (método y trayectoria) y galería.
import { ButtonLink } from '@/components/ButtonLink'
import { CookiePreferencesButton } from '@/components/CookieBanner'
import { Highlight } from '@/components/Highlight'
import { Icon } from '@/components/Icon'
import { hasMedia } from '@/components/Media'
import { Photo } from '@/components/Photo'
import { RichText } from '@/components/RichText'
import { reveal } from '@/components/motion/reveal'
import { photoSets, type DemoPhotoKey } from '@/lib/demo-photos'
import { resolveLink } from '@/lib/links'
import type { Site } from '@/lib/site'
import type { OverrideProps } from '../shared'
import { copy } from './copy'
import { Eyebrow, SectionHead, band, linkCtx, sectorPhotos, serif } from './ui'

const pad = (n: number) => String(n).padStart(2, '0')

// ─── Contenido ─────────────────────────────────────────────────────────────────────────────────
export function ConfianzaContent(props: OverrideProps<'content'>) {
  const { block, site, page } = props
  const b = band(props)

  // Documento legal (privacidad): hoja con borde fino y ficha lateral.
  if (page === 'privacidad') {
    const email = site.settings.email
    return (
      <section className={`${b.className} py-14 sm:py-20`}>
        <div className="container-site grid gap-8 lg:grid-cols-12 lg:gap-12">
          <aside className="lg:col-span-4">
            <div className="rounded-card border border-line bg-surface p-6 lg:sticky lg:top-28">
              <span className="grid size-10 place-items-center rounded-ui bg-ink text-white">
                <Icon name="shield" className="size-5" />
              </span>
              {block.title && (
                <p className={`${serif} mt-5 text-xl leading-snug text-ink`}>{block.title}</p>
              )}
              {email && (
                <p className="mt-4 text-sm leading-relaxed text-muted">
                  <a
                    href={`mailto:${email}`}
                    className="font-semibold text-accent [overflow-wrap:anywhere] underline-offset-4 hover:underline"
                  >
                    {email}
                  </a>
                </p>
              )}
              <p className="mt-5 border-t border-line pt-4 text-sm font-semibold text-ink [&_button]:hover:text-accent">
                <CookiePreferencesButton label={site.dict.footer.cookies} />
              </p>
            </div>
          </aside>
          <article className="cz-doc rounded-card border border-line bg-white p-6 sm:p-10 lg:col-span-8 lg:p-14">
            <RichText data={block.body} />
          </article>
        </div>
      </section>
    )
  }

  return (
    <section className={`${b.className} py-16 sm:py-24`}>
      <div className="container-site grid gap-8 lg:grid-cols-12 lg:gap-16">
        <div {...reveal('up')} className="lg:col-span-5">
          {block.eyebrow && (
            <Eyebrow dark={b.dark} className="mb-5">
              {block.eyebrow}
            </Eyebrow>
          )}
          {block.title && (
            <h2
              className={`${serif} text-[2rem] leading-[1.1] sm:text-[2.6rem] ${b.dark ? 'text-white' : 'text-ink'}`}
            >
              <Highlight text={block.title} dark={b.dark} />
            </h2>
          )}
        </div>
        <div
          {...reveal('up', 1)}
          className="cz-editorial border-line lg:col-span-7 lg:border-l lg:pl-12"
        >
          <RichText data={block.body} />
        </div>
      </div>
    </section>
  )
}

// ─── Imagen y texto ────────────────────────────────────────────────────────────────────────────
const imageTextDemo: Record<string, DemoPhotoKey> = {
  nosotros: 'city-towers',
  'cultura-msa': 'kickoff-room',
}

function OfficesCard({ site }: { site: Site }) {
  const t = site.dict.contact
  const offices = site.settings.offices ?? []
  const badge = (s?: string | null) =>
    s === 'soon' ? t.soon : s === 'international' ? t.international : null
  return (
    <div>
      <p className="text-[0.66rem] font-semibold tracking-[0.14em] text-muted uppercase">
        {t.regionalTitle}
      </p>
      <ul className="mt-3 space-y-2.5">
        {site.settings.officeName && (
          <li className="flex items-center gap-2.5 text-sm font-semibold text-ink">
            <span className="size-2 rounded-full bg-accent" aria-hidden />
            {site.settings.officeName}
          </li>
        )}
        {offices.map((o, i) => (
          <li key={o.id ?? i} className="flex flex-wrap items-center gap-2.5 text-sm text-ink">
            <span
              className={`size-2 rounded-full ${o.status === 'active' ? 'bg-accent' : 'border border-accent'}`}
              aria-hidden
            />
            {o.name}
            {badge(o.status) && (
              <span className="rounded-[5px] bg-accent-soft px-1.5 py-px text-[0.6rem] font-semibold tracking-wide text-accent uppercase">
                {badge(o.status)}
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}

export function ConfianzaImageText(props: OverrideProps<'imageText'>) {
  const { block, site, page } = props
  const b = band(props)
  const link = resolveLink(block.link, linkCtx(site))
  const imageLeft = block.imagePosition === 'left'
  const demo = imageTextDemo[page] ?? 'office-open'
  const showOffices =
    page === 'nosotros' && ((site.settings.offices?.length ?? 0) > 0 || !!site.settings.officeName)
  return (
    <section className={`${b.className} py-16 sm:py-24`}>
      <div className="container-site grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div {...reveal('up')} className={imageLeft ? 'lg:order-2' : ''}>
          {block.eyebrow && (
            <Eyebrow dark={b.dark} className="mb-5">
              {block.eyebrow}
            </Eyebrow>
          )}
          {block.title && (
            <h2
              className={`${serif} text-[2rem] leading-[1.1] sm:text-[2.6rem] ${b.dark ? 'text-white' : 'text-ink'}`}
            >
              <Highlight text={block.title} dark={b.dark} />
            </h2>
          )}
          <div className="cz-copy mt-6">
            <RichText data={block.body} />
          </div>
          {link && (
            <div className="mt-8">
              <ButtonLink
                link={link}
                label={link.label || site.dict.common.learnMore}
                variant={b.dark ? 'light' : 'accent'}
                arrow={false}
              />
            </div>
          )}
        </div>
        <div
          className={`relative ${imageLeft ? 'lg:order-1' : ''} ${showOffices ? 'pb-24 sm:pb-16' : ''}`}
        >
          <div
            {...reveal('mask')}
            className="relative aspect-[5/4] overflow-hidden rounded-card ring-1 ring-line"
          >
            <Photo
              media={block.image}
              demo={demo}
              size="card"
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="parallax"
            />
          </div>
          {showOffices && (
            <div
              {...reveal('up', 2)}
              className={`absolute bottom-0 w-[min(20rem,calc(100%-2rem))] rounded-card border border-line bg-white p-5 shadow-[0_30px_60px_-30px_rgba(11,31,63,0.45)] ${imageLeft ? 'right-4 sm:-right-6' : 'left-4 sm:-left-6'}`}
            >
              <OfficesCard site={site} />
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

// ─── Características ───────────────────────────────────────────────────────────────────────────
type FeatureItem = NonNullable<OverrideProps<'features'>['block']['items']>[number]

/** Sectores: retícula de celdas con borde fino; al pasar el cursor aparece la foto del sector. */
function Sectors({ items }: { items: FeatureItem[] }) {
  return (
    <div
      className="grid overflow-hidden rounded-card border border-line bg-line sm:grid-cols-2 lg:grid-cols-3"
      style={{ gap: 1 }}
    >
      {items.map((item, i) => (
        <div
          key={item.id ?? i}
          {...reveal('fade', i, 70)}
          className="group relative isolate flex flex-col overflow-hidden bg-white p-6 sm:min-h-[230px] sm:p-8"
        >
          <div
            className="absolute inset-0 -z-10 opacity-0 transition duration-500 group-hover:opacity-100"
            aria-hidden
          >
            <Photo
              demo={sectorPhotos[i % sectorPhotos.length]}
              alt=""
              sizes="(min-width: 1024px) 33vw, 50vw"
              className="scale-105 transition duration-700 group-hover:scale-100"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/80 to-ink/40" />
          </div>
          <div className="flex items-start justify-between">
            <span className="grid size-11 place-items-center rounded-ui bg-accent-soft text-accent transition group-hover:bg-white/15 group-hover:text-white">
              <Icon name={item.icon ?? 'shield'} className="size-5" />
            </span>
            <span
              className="relative size-14 overflow-hidden rounded-ui ring-1 ring-line lg:hidden"
              aria-hidden
            >
              <Photo demo={sectorPhotos[i % sectorPhotos.length]} alt="" sizes="56px" />
            </span>
            <span className="hidden text-xs font-semibold text-muted tabular-nums transition group-hover:text-white/60 lg:block">
              {pad(i + 1)}
            </span>
          </div>
          <h3
            className={`${serif} mt-auto pt-5 text-xl leading-snug text-ink transition group-hover:text-white sm:pt-8`}
          >
            {item.title}
          </h3>
          {item.text && (
            <p className="mt-2 text-sm leading-relaxed text-muted transition group-hover:text-white/80">
              {item.text}
            </p>
          )}
        </div>
      ))}
    </div>
  )
}

/** Misión y visión: foto a un lado y dos declaraciones en serifa. */
function Statements({
  items,
  title,
  eyebrow,
}: {
  items: FeatureItem[]
  title?: string | null
  eyebrow?: string | null
}) {
  return (
    <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
      <div
        {...reveal('mask')}
        className="relative hidden min-h-[420px] overflow-hidden rounded-card ring-1 ring-line lg:block"
      >
        <Photo demo="hero-boardroom" alt="" sizes="40vw" className="parallax" />
      </div>
      <div>
        <div {...reveal('up')}>
          {eyebrow && <Eyebrow className="mb-5">{eyebrow}</Eyebrow>}
          {title && (
            <h2 className={`${serif} text-[2rem] leading-[1.1] text-ink sm:text-[2.75rem]`}>
              <Highlight text={title} />
            </h2>
          )}
        </div>
        <div className="mt-10 divide-y divide-line border-y border-line">
          {items.map((item, i) => (
            <div
              key={item.id ?? i}
              {...reveal('up', i + 1)}
              className="grid gap-4 py-8 sm:grid-cols-[9rem_1fr] sm:gap-8"
            >
              <p className="flex items-center gap-3 text-sm font-semibold text-accent sm:flex-col sm:items-start sm:gap-2">
                <span className="grid size-10 place-items-center rounded-ui bg-accent-soft">
                  <Icon name={item.icon ?? 'shield'} className="size-5" />
                </span>
                <span className="tracking-[0.12em] uppercase">{item.title}</span>
              </p>
              {item.text && (
                <p className="font-display text-[1.2rem] leading-relaxed text-ink sm:text-[1.35rem]">
                  {item.text}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/** Valores (sin texto): lista numerada con íconos; la última celda cierra con el lema de la firma. */
function Values({ items, site }: { items: FeatureItem[]; site: Site }) {
  const filler = items.length % 4 !== 0
  return (
    <ol
      className="grid grid-cols-2 overflow-hidden rounded-card border border-line bg-line lg:grid-cols-4"
      style={{ gap: 1 }}
    >
      {items.map((item, i) => (
        <li
          key={item.id ?? i}
          {...reveal('fade', i, 60)}
          className="flex min-h-[132px] flex-col bg-white p-4 sm:min-h-[170px] sm:p-6"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-muted tabular-nums">{pad(i + 1)}</span>
            <Icon name={item.icon ?? 'shield'} className="size-5 text-accent" />
          </div>
          <p className={`${serif} mt-auto pt-6 text-base leading-snug text-ink sm:pt-8 sm:text-lg`}>
            {item.title}
          </p>
        </li>
      ))}
      {filler && (
        <li
          className={`on-dark grid-lines flex min-h-[132px] flex-col justify-between bg-ink p-4 text-white sm:min-h-[170px] sm:p-6 ${items.length % 2 === 0 ? 'col-span-2 lg:col-span-1' : ''}`}
        >
          <span className="text-xs font-semibold tracking-[0.14em] text-[#9db7ff] uppercase">
            MSA
          </span>
          <p className={`${serif} text-base leading-snug sm:text-lg`}>{site.dict.brand.tagline}</p>
        </li>
      )}
    </ol>
  )
}

/** Tarjetas numeradas (Vida en MSA y otras listas); una foto completa la retícula. */
function FeatureCards({ items, page }: { items: FeatureItem[]; page: string }) {
  const fillers = (3 - (items.length % 3)) % 3
  const demo: DemoPhotoKey = page === 'cultura-msa' ? 'team-workshop' : 'meeting-table'
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item, i) => (
        <div
          key={item.id ?? i}
          {...reveal('up', i, 70)}
          className="flex flex-col rounded-card border border-line bg-white p-6 sm:p-7"
        >
          <div className="flex items-center justify-between">
            <span className="grid size-11 place-items-center rounded-ui bg-accent-soft text-accent">
              <Icon name={item.icon ?? 'shield'} className="size-5" />
            </span>
            <span className="text-xs font-semibold text-muted tabular-nums">{pad(i + 1)}</span>
          </div>
          <h3 className={`${serif} mt-8 text-xl leading-snug text-ink`}>{item.title}</h3>
          {item.text && (
            <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{item.text}</p>
          )}
        </div>
      ))}
      {fillers > 0 && (
        <div
          {...reveal('zoom', items.length)}
          className={`relative hidden min-h-[220px] overflow-hidden rounded-card ring-1 ring-line sm:block ${fillers === 2 ? 'lg:col-span-2' : ''} ${items.length % 2 === 0 ? 'sm:hidden lg:block' : ''}`}
        >
          <Photo demo={demo} alt="" sizes="(min-width: 1024px) 66vw, 50vw" />
        </div>
      )}
    </div>
  )
}

export function ConfianzaFeatures(props: OverrideProps<'features'>) {
  const { block, site, page } = props
  const items = block.items ?? []
  if (!items.length) return null
  const b = band(props)
  const kind =
    items.length === 2
      ? 'statements'
      : items.every((i) => !i.text)
        ? 'values'
        : items.length === 6
          ? 'sectors'
          : 'cards'
  return (
    <section className={`${b.className} py-16 sm:py-24`}>
      <div className="container-site">
        {kind === 'statements' ? (
          <Statements items={items} title={block.title} eyebrow={block.eyebrow} />
        ) : (
          <>
            <SectionHead
              eyebrow={block.eyebrow}
              title={block.title}
              intro={block.intro}
              dark={b.dark}
            />
            {kind === 'sectors' && <Sectors items={items} />}
            {kind === 'values' && <Values items={items} site={site} />}
            {kind === 'cards' && <FeatureCards items={items} page={page} />}
          </>
        )}
      </div>
    </section>
  )
}

// ─── Línea de tiempo ───────────────────────────────────────────────────────────────────────────
type TimelineItem = NonNullable<OverrideProps<'timeline'>['block']['items']>[number]

/** "Cómo trabajamos": hoja de ruta de cumplimiento con riel de progreso y fases numeradas. */
function Roadmap({ items, site, ring }: { items: TimelineItem[]; site: Site; ring: string }) {
  const t = copy(site.locale)
  return (
    <div {...reveal('fade')} className="relative">
      {/* Riel horizontal (escritorio) */}
      <div
        className="absolute top-[1.375rem] right-[calc(25%-2.875rem)] left-[1.375rem] hidden h-px bg-line lg:block"
        aria-hidden
      >
        <span className="grow-x block h-full w-full bg-accent" />
      </div>
      <ol className="relative grid gap-0 lg:grid-cols-4 lg:gap-8">
        {items.map((item, i) => (
          <li
            key={item.id ?? i}
            className="relative grid grid-cols-[2.75rem_1fr] gap-5 pb-10 last:pb-0 lg:block lg:pb-0"
          >
            {/* Riel vertical (móvil) */}
            {i < items.length - 1 && (
              <span
                className="absolute top-11 bottom-0 left-[1.375rem] w-px bg-line lg:hidden"
                aria-hidden
              />
            )}
            <span
              className={`relative z-10 grid size-11 place-items-center rounded-full border border-accent bg-white text-sm font-semibold text-accent tabular-nums ${ring}`}
            >
              {item.year}
            </span>
            <div className="lg:mt-7 lg:pr-4">
              <p className="text-[0.68rem] font-semibold tracking-[0.14em] text-muted uppercase">
                {t.phase} {item.year}
              </p>
              <h3 className={`${serif} mt-2 text-xl leading-snug text-ink`}>{item.title}</h3>
              {item.text && (
                <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{item.text}</p>
              )}
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}

/** "Trayectoria": columna con foto fija y lista con riel vertical; el último hito, en curso. */
function Journey({
  items,
  block,
  dark,
}: {
  items: TimelineItem[]
  block: OverrideProps<'timeline'>['block']
  dark: boolean
}) {
  return (
    <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
      <div>
        <div className="lg:sticky lg:top-28">
          <div {...reveal('up')}>
            {block.eyebrow && (
              <Eyebrow dark={dark} className="mb-5">
                {block.eyebrow}
              </Eyebrow>
            )}
            {block.title && (
              <h2
                className={`${serif} text-[2rem] leading-[1.1] sm:text-[2.75rem] ${dark ? 'text-white' : 'text-ink'}`}
              >
                <Highlight text={block.title} dark={dark} />
              </h2>
            )}
          </div>
          <div
            {...reveal('mask', 1)}
            className="relative mt-10 hidden aspect-[4/3] overflow-hidden rounded-card ring-1 ring-line lg:block"
          >
            <Photo demo="building-glass" alt="" sizes="40vw" />
          </div>
        </div>
      </div>
      <ol className="relative">
        <span
          className={`absolute top-2 bottom-2 left-[7px] w-px ${dark ? 'bg-white/15' : 'bg-line'}`}
          aria-hidden
        />
        {items.map((item, i) => {
          const last = i === items.length - 1
          return (
            <li
              key={item.id ?? i}
              {...reveal('up', i, 90)}
              className="relative pb-10 pl-10 last:pb-0"
            >
              <span
                className={`absolute top-1.5 left-0 size-[15px] rounded-full border-2 ${
                  last
                    ? 'border-dashed border-accent bg-white'
                    : 'border-accent bg-accent shadow-[0_0_0_4px_var(--color-accent-soft)]'
                }`}
                aria-hidden
              />
              <p className="text-[0.7rem] font-semibold tracking-[0.14em] text-accent uppercase">
                {item.year}
              </p>
              <h3
                className={`${serif} mt-2 text-[1.35rem] leading-snug ${dark ? 'text-white' : 'text-ink'}`}
              >
                {item.title}
              </h3>
              {item.text && (
                <p
                  className={`mt-2 max-w-xl leading-relaxed ${dark ? 'text-white/70' : 'text-muted'}`}
                >
                  {item.text}
                </p>
              )}
            </li>
          )
        })}
      </ol>
    </div>
  )
}

export function ConfianzaTimeline(props: OverrideProps<'timeline'>) {
  const { block, site } = props
  const items = block.items ?? []
  if (!items.length) return null
  const b = band(props)
  const process = items.every((i) => /^\d+$/.test((i.year ?? '').trim()))
  if (!process) {
    return (
      <section className={`${b.className} py-16 sm:py-24`}>
        <div className="container-site">
          <Journey items={items} block={block} dark={b.dark} />
        </div>
      </section>
    )
  }
  const t = copy(site.locale)
  const ring =
    b.tone === 'surface' ? 'shadow-[0_0_0_6px_var(--color-surface)]' : 'shadow-[0_0_0_6px_#fff]'
  return (
    <section className={`${b.className} py-16 sm:py-24`}>
      <div className="container-site">
        <SectionHead
          eyebrow={block.eyebrow}
          title={block.title}
          dark={b.dark}
          aside={
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between lg:flex-col lg:items-start">
              <p className="text-base leading-relaxed text-muted sm:text-lg">{t.roadmapNote}</p>
              <ButtonLink
                link={site.booking}
                label={t.startDiagnosis}
                variant="outline"
                arrow={false}
              />
            </div>
          }
        />
        <Roadmap items={items} site={site} ring={ring} />
      </div>
    </section>
  )
}

// ─── Galería ───────────────────────────────────────────────────────────────────────────────────
const galleryDemo: Record<string, DemoPhotoKey[]> = {
  inicio: ['team-workshop', 'seminar', 'kickoff-room', 'team-lounge', 'conference'],
  nosotros: ['office-open', 'meeting-table', 'team-laptop', 'consult-women', 'office-corridor'],
  'cultura-msa': photoSets.culture,
}

export function ConfianzaGallery(props: OverrideProps<'gallery'>) {
  const { block, site, page } = props
  const b = band(props)
  const images = (block.images ?? []).filter(hasMedia)
  const tiles = images.length
    ? images.map((m) => ({ media: m, demo: undefined }))
    : (galleryDemo[page] ?? photoSets.culture.slice(0, 5)).map((demo) => ({
        media: undefined,
        demo,
      }))
  // Solo se muestra el enlace que el panel rotula (el valor por defecto sin texto llevaría a la agenda).
  const link = block.link?.label ? resolveLink(block.link, linkCtx(site)) : null
  const mosaic = tiles.length > 5
  return (
    <section className={`${b.className} py-16 sm:py-24`}>
      <div className="container-site">
        <SectionHead
          eyebrow={block.eyebrow}
          title={block.title}
          intro={block.intro}
          dark={b.dark}
          aside={
            link && (
              <div className={block.intro ? 'mt-6' : ''}>
                <ButtonLink
                  link={link}
                  label={link.label || site.dict.common.learnMore}
                  variant={b.dark ? 'light' : 'outline'}
                  arrow={false}
                />
              </div>
            )
          }
        />
      </div>
      {mosaic ? (
        <div className="container-site">
          <div className="grid auto-rows-[150px] grid-cols-2 gap-3 sm:auto-rows-[200px] md:grid-cols-4">
            {tiles.map((t, i) => (
              <figure
                key={i}
                {...reveal('fade', i, 60)}
                className={`relative overflow-hidden rounded-card-sm ring-1 ring-line ${i === 0 ? 'col-span-2 row-span-2' : ''} ${i === 5 ? 'col-span-2' : ''}`}
              >
                <Photo
                  media={t.media}
                  demo={t.demo}
                  sizes="(min-width: 768px) 50vw, 50vw"
                  className="transition duration-700 hover:scale-[1.04]"
                />
              </figure>
            ))}
          </div>
        </div>
      ) : (
        <div className="container-site">
          <div className="-mx-5 flex snap-x gap-3 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-[1.35fr_1fr_1.35fr_1fr] sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-[1.35fr_1fr_1.35fr_1fr_1.1fr] [&::-webkit-scrollbar]:hidden">
            {tiles.slice(0, 5).map((t, i) => (
              <figure
                key={i}
                {...reveal('mask', i, 90)}
                className={`relative h-[260px] w-[78%] shrink-0 snap-start overflow-hidden rounded-card-sm ring-1 ring-line sm:h-[300px] sm:w-auto lg:h-[340px] ${i === 4 ? 'sm:hidden lg:block' : ''}`}
              >
                <Photo
                  media={t.media}
                  demo={t.demo}
                  sizes="(min-width: 1024px) 24vw, (min-width: 640px) 30vw, 80vw"
                  className="transition duration-700 hover:scale-[1.04]"
                />
              </figure>
            ))}
          </div>
        </div>
      )}
    </section>
  )
}
