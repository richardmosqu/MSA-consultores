// C · Confianza — firma de asesoría financiera. Estilos en ./styles.css.
import type { DesignModule } from '../types'
import * as C from './blocks'

export const design: DesignModule = {
  blocks: {
    hero: C.ConfianzaHero,
    highlights: C.ConfianzaHighlights,
    stats: C.ConfianzaStats,
    servicesGrid: C.ConfianzaServices,
    departments: C.ConfianzaDepartments,
    testimonials: C.ConfianzaTestimonials,
    latestPosts: C.ConfianzaInsights,
    cta: C.ConfianzaCta,
  },
}
