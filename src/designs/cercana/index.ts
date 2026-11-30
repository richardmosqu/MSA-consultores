// B · Cercana — luminosa y moderna: paneles redondeados, mucho aire y la foto como protagonista.
// Inspirada en una plantilla fintech serena: secciones enmarcadas con margen al borde y radios de 24 px,
// superficies blancas y gris frío, azul noche como tinta y el azul de MSA como único acento,
// titulares en Outfit de peso regular, texto en Manrope, botones píldora con círculo de flecha.
// Estilos en ./styles.css.
import type { DesignModule } from '../types'
import * as A from './blocks'
import * as B from './blocks-more'
import { CercanaHero } from './hero'
import { CercanaFooter } from './Footer'
import * as P from './pages'

export const design: DesignModule = {
  blocks: {
    hero: CercanaHero,
    highlights: A.CercanaHighlights,
    stats: A.CercanaStats,
    servicesGrid: A.CercanaServices,
    departments: A.CercanaDepartments,
    tools: A.CercanaTools,
    content: A.CercanaContent,
    imageText: A.CercanaImageText,
    features: A.CercanaFeatures,
    timeline: A.CercanaTimeline,
    teamGrid: B.CercanaTeam,
    latestPosts: B.CercanaPosts,
    testimonials: B.CercanaTestimonials,
    faq: B.CercanaFaq,
    gallery: B.CercanaGallery,
    cta: B.CercanaCta,
  },
  pages: {
    services: P.ServicesPage,
    service: P.ServicePage,
    team: P.TeamPage,
    blog: P.BlogPage,
    post: P.PostPage,
    contact: P.ContactPage,
  },
  Footer: CercanaFooter,
}
