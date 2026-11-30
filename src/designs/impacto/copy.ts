// Textos propios de A · Impacto (lo que no está en los diccionarios generales).
import type { Locale } from '@/i18n/config'

const es = {
  fiscalAlert: 'Alerta fiscal',
  laborAlert: 'Alerta laboral',
  nextDeadline: 'Próximo vencimiento',
  followInstagram: 'Síguenos en Instagram',
  instagram: 'Instagram',
  viewArea: 'Ver área',
  allAreas: 'Todas las áreas',
  otherAreas: 'Otras áreas',
  otherAreasTitle: 'Sigue *explorando*',
  related: 'Sigue leyendo',
  relatedTitle: 'Más *alertas y novedades*',
  moreTeams: 'Más equipos',
  moreTeamsTitle: 'Un equipo *multidisciplinario*',
  teamCtaTitle: '¿Quieres hablar con *nuestro equipo*?',
  teamCtaText: 'Agenda una consultoría con el área que necesitas o escríbenos por WhatsApp.',
  servicesCtaTitle: '¿No sabes por dónde *empezar*?',
  servicesCtaText: 'Cuéntanos tu caso y te conectamos con el área indicada.',
  footerKicker: 'MSA Consultores',
}

type Copy = typeof es

const en: Copy = {
  fiscalAlert: 'Tax alert',
  laborAlert: 'Labor alert',
  nextDeadline: 'Next deadline',
  followInstagram: 'Follow us on Instagram',
  instagram: 'Instagram',
  viewArea: 'View area',
  allAreas: 'All areas',
  otherAreas: 'Other areas',
  otherAreasTitle: 'Keep *exploring*',
  related: 'Keep reading',
  relatedTitle: 'More *alerts and news*',
  moreTeams: 'More teams',
  moreTeamsTitle: 'A *multidisciplinary* team',
  teamCtaTitle: 'Want to talk to *our team*?',
  teamCtaText: 'Book a consultation with the area you need or message us on WhatsApp.',
  servicesCtaTitle: 'Not sure where to *start*?',
  servicesCtaText: 'Tell us about your case and we will connect you with the right area.',
  footerKicker: 'MSA Consultores',
}

const pt: Copy = {
  fiscalAlert: 'Alerta fiscal',
  laborAlert: 'Alerta trabalhista',
  nextDeadline: 'Próximo vencimento',
  followInstagram: 'Siga-nos no Instagram',
  instagram: 'Instagram',
  viewArea: 'Ver área',
  allAreas: 'Todas as áreas',
  otherAreas: 'Outras áreas',
  otherAreasTitle: 'Continue *explorando*',
  related: 'Continue lendo',
  relatedTitle: 'Mais *alertas e novidades*',
  moreTeams: 'Mais equipes',
  moreTeamsTitle: 'Uma equipe *multidisciplinar*',
  teamCtaTitle: 'Quer falar com *nossa equipe*?',
  teamCtaText: 'Agende uma consultoria com a área de que você precisa ou fale conosco pelo WhatsApp.',
  servicesCtaTitle: 'Não sabe por onde *começar*?',
  servicesCtaText: 'Conte-nos o seu caso e conectamos você com a área certa.',
  footerKicker: 'MSA Consultores',
}

const it: Copy = {
  fiscalAlert: 'Allerta fiscale',
  laborAlert: 'Allerta lavoro',
  nextDeadline: 'Prossima scadenza',
  followInstagram: 'Seguici su Instagram',
  instagram: 'Instagram',
  viewArea: "Vedi l'area",
  allAreas: 'Tutte le aree',
  otherAreas: 'Altre aree',
  otherAreasTitle: 'Continua a *esplorare*',
  related: 'Continua a leggere',
  relatedTitle: 'Altre *allerte e novità*',
  moreTeams: 'Altri team',
  moreTeamsTitle: 'Un team *multidisciplinare*',
  teamCtaTitle: 'Vuoi parlare con *il nostro team*?',
  teamCtaText: "Prenota una consulenza con l'area di cui hai bisogno o scrivici su WhatsApp.",
  servicesCtaTitle: 'Non sai da dove *iniziare*?',
  servicesCtaText: "Raccontaci il tuo caso e ti metteremo in contatto con l'area giusta.",
  footerKicker: 'MSA Consultores',
}

const copies: Record<Locale, Copy> = { es, en, pt, it }

export const copyFor = (locale: Locale): Copy => copies[locale] ?? es
