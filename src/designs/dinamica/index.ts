// D · Dinámica — fintech sobrio con retícula bento. Estilos en ./styles.css.
import type { DesignModule } from '../types'
import * as D from './blocks'

export const design: DesignModule = {
  blocks: {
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
