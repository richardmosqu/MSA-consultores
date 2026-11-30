// Bloques propios de cada propuesta. Si una propuesta no define un bloque, se usa el general.
import type { DesignId } from '@/lib/designs'
import * as C from './confianza'
import * as D from './dinamica'
import type { Block, OverrideProps } from './shared'

type Overrides = { [K in Block['blockType']]?: (props: OverrideProps<K>) => React.ReactNode | Promise<React.ReactNode> }

export const designBlocks: Partial<Record<DesignId, Overrides>> = {
  confianza: {
    hero: C.ConfianzaHero,
    highlights: C.ConfianzaHighlights,
    stats: C.ConfianzaStats,
    servicesGrid: C.ConfianzaServices,
    departments: C.ConfianzaDepartments,
    testimonials: C.ConfianzaTestimonials,
    latestPosts: C.ConfianzaInsights,
    cta: C.ConfianzaCta,
  },
  dinamica: {
    hero: D.DinamicaHero,
    highlights: D.DinamicaHighlights,
    stats: D.DinamicaStats,
    servicesGrid: D.DinamicaServices,
    departments: D.DinamicaDepartments,
    teamGrid: D.DinamicaTeam,
    testimonials: D.DinamicaTestimonials,
    cta: D.DinamicaCta,
  },
}
