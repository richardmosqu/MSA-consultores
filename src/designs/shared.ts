import type { Page } from '@/payload-types'
import type { Site } from '@/lib/site'
import { bookingLink } from '@/lib/links'
import type { NeedBooking, NeedService } from './NeedsExplorer'

export type Block = NonNullable<Page['layout']>[number]
export type Of<T extends Block['blockType']> = Extract<Block, { blockType: T }>

export type OverrideProps<T extends Block['blockType']> = {
  block: Of<T>
  site: Site
  first?: boolean
  blocks: Block[]
  breadcrumbs?: { href?: string; label: string }[]
}

/** Datos para la herramienta de necesidades a partir del sitio (servicios y agenda por departamento). */
export function needsData(site: Site) {
  const services: Record<string, NeedService> = {}
  for (const s of site.serviceLinks) {
    const slug = s.href.split('/').pop() ?? ''
    services[slug] = { slug, title: s.label, href: s.href, icon: s.icon }
  }
  const general = bookingLink(site.settings, site.locale)
  const booking: Record<string, NeedBooking> & { _default: NeedBooking } = {
    _default: { href: general.href, external: general.external },
  }
  for (const d of site.settings.departments ?? []) {
    const l = bookingLink(site.settings, site.locale, d.bookingUrl)
    booking[d.name] = { href: l.href, external: l.external }
  }
  return { services, booking }
}

export const findBlock = <T extends Block['blockType']>(blocks: Block[], type: T) =>
  blocks.find((b) => b.blockType === type) as Of<T> | undefined
