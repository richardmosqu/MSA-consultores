// C · Confianza — firma de asesoría financiera: azul noche, azul rey de MSA y grises fríos;
// titulares en Source Serif 4, texto en Inter, retícula fina tipo gráfico y tarjetas con borde fino.
// Estilos en ./styles.css (todo bajo [data-design='confianza']).
import type { DesignModule } from '../types'
import * as B from './blocks'
import * as E from './editorial'
import { ConfianzaFooter } from './Footer'
import { ConfianzaHero } from './hero'
import * as P from './pages'

export const design: DesignModule = {
  blocks: {
    hero: ConfianzaHero,
    highlights: B.ConfianzaHighlights,
    stats: B.ConfianzaStats,
    servicesGrid: B.ConfianzaServices,
    departments: B.ConfianzaDepartments,
    tools: B.ConfianzaTools,
    teamGrid: B.ConfianzaTeam,
    testimonials: B.ConfianzaTestimonials,
    latestPosts: B.ConfianzaInsights,
    faq: B.ConfianzaFaq,
    cta: B.ConfianzaCta,
    content: E.ConfianzaContent,
    imageText: E.ConfianzaImageText,
    features: E.ConfianzaFeatures,
    timeline: E.ConfianzaTimeline,
    gallery: E.ConfianzaGallery,
  },
  pages: {
    services: P.ServicesPage,
    service: P.ServicePage,
    team: P.TeamPage,
    blog: P.BlogPage,
    post: P.PostPage,
    contact: P.ContactPage,
  },
  Footer: ConfianzaFooter,
}
