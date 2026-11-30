// D · Dinámica — fintech sobrio con retícula bento. Estilos en ./styles.css, textos fijos en ./copy.ts.
import type { DesignModule } from '../types'
import * as D from './blocks'
import { DinamicaFooter } from './Footer'
import * as P from './pages'

export const design: DesignModule = {
  blocks: {
    hero: D.DinamicaHero,
    highlights: D.DinamicaHighlights,
    stats: D.DinamicaStats,
    servicesGrid: D.DinamicaServices,
    departments: D.DinamicaDepartments,
    content: D.DinamicaContent,
    imageText: D.DinamicaImageText,
    features: D.DinamicaFeatures,
    timeline: D.DinamicaTimeline,
    teamGrid: D.DinamicaTeam,
    latestPosts: D.DinamicaPosts,
    testimonials: D.DinamicaTestimonials,
    faq: D.DinamicaFaq,
    tools: D.DinamicaTools,
    gallery: D.DinamicaGallery,
    cta: D.DinamicaCta,
  },
  pages: {
    services: P.ServicesPage,
    service: P.ServicePage,
    team: P.TeamPage,
    blog: P.BlogPage,
    post: P.PostPage,
    contact: P.ContactPage,
  },
  Footer: DinamicaFooter,
}
