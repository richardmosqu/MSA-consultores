// A · Impacto — fiel al Instagram de MSA: azul noche y azul eléctrico, Montserrat 900 en mayúsculas,
// fotos con cortes diagonales, trama de puntos y bloques de color planos tipo póster.
// Estilos en ./styles.css (todo bajo [data-design='impacto']).
import type { DesignModule } from '../types'
import * as B from './blocks'
import { ImpactoFooter } from './Footer'
import * as P from './pages'

export const design: DesignModule = {
  blocks: {
    hero: B.ImpactoHero,
    highlights: B.ImpactoHighlights,
    stats: B.ImpactoStats,
    servicesGrid: B.ImpactoServices,
    departments: B.ImpactoDepartments,
    content: B.ImpactoContent,
    imageText: B.ImpactoImageText,
    features: B.ImpactoFeatures,
    timeline: B.ImpactoTimeline,
    teamGrid: B.ImpactoTeam,
    latestPosts: B.ImpactoPosts,
    testimonials: B.ImpactoTestimonials,
    faq: B.ImpactoFaq,
    tools: B.ImpactoTools,
    gallery: B.ImpactoGallery,
    cta: B.ImpactoCta,
  },
  pages: {
    services: P.ServicesPage,
    service: P.ServicePage,
    team: P.TeamPage,
    blog: P.BlogPage,
    post: P.PostPage,
    contact: P.ContactPage,
  },
  Footer: ImpactoFooter,
}
