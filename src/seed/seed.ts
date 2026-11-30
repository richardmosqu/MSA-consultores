// Contenido inicial del sitio (ver content.ts). Sin dependencias de la configuración de Payload,
// para poder usarlo desde el CLI y desde onInit.
import type { Payload } from 'payload'
import type { Page } from '../payload-types'
import * as c from './content'
import * as x from './content-extra'
import { doc, h, p, paragraphs, ul } from './lexical'
import { localizeContent } from './localize'
import en from './translations/en.json'
import it from './translations/it.json'
import pt from './translations/pt.json'

/** Traducciones del contenido inicial: "texto en español" → texto en cada idioma. */
const translations: Record<string, Record<string, string>> = { en, pt, it }

/** Súbela cuando cambie el contenido de ejemplo: el arranque con SEED_ON_START=1 lo vuelve a cargar. */
export const SEED_VERSION = 4

type CollectionSlug = 'services' | 'team' | 'team-groups' | 'testimonials' | 'pages' | 'posts'
const ctx = { disableRevalidate: true }

async function upsert(
  payload: Payload,
  collection: CollectionSlug,
  where: Record<string, { equals: unknown }>,
  data: Record<string, unknown>,
) {
  const { docs } = await payload.find({ collection, where, limit: 1, depth: 0, context: ctx })
  if (docs[0]) {
    return payload.update({ collection, id: docs[0].id, data, locale: 'es', depth: 0, context: ctx } as never)
  }
  return payload.create({ collection, data, locale: 'es', depth: 0, context: ctx } as never)
}

type Blocks = NonNullable<Page['layout']>
type IconValue = 'tax' | 'accounting' | 'labor' | 'finance' | 'talent' | 'audit' | 'legal' | 'compliance' | 'shield' | 'building' | 'calendar' | 'globe'

const pages: { slug: string; title: string; layout: Blocks }[] = [
  {
    slug: 'inicio',
    title: 'Inicio',
    layout: [
      {
        blockType: 'hero',
        eyebrow: 'Consultoría que te da tranquilidad',
        title: 'Más que asesoría, *aliados estratégicos*',
        subtitle:
          'Consultoría fiscal, financiera, legal, compliance y capital humano para empresas en Panamá y la región.',
        primary: { type: 'booking', label: 'Agenda una consultoría' },
        secondary: { type: 'whatsapp', label: 'WhatsApp' },
        size: 'large',
      },
      {
        blockType: 'highlights',
        items: [
          {
            label: 'Quiénes somos',
            title: 'Una firma multidisciplinaria con más de 18 años de experiencia',
            text: c.intro.firma1,
            link: { type: 'internal', route: 'nosotros' },
          },
          {
            label: 'Agenda una consultoría',
            title: 'Conecta con el área especializada según tu necesidad',
            text: 'Presidencia · Fiscal · RRHH · Legal · Finanzas',
            accent: true,
            link: { type: 'booking' },
          },
          {
            label: 'Casos de éxito',
            title: '«Los recomendaría con los ojos cerrados»',
            text: 'Rogelio Romero — Concretex, S.A.',
            link: { type: 'internal', route: 'casos-de-exito' },
          },
        ],
      },
      {
        blockType: 'servicesGrid',
        eyebrow: 'Servicios',
        title: 'Soluciones integrales para *cada etapa* de tu empresa',
        intro: c.servicesIntro,
        onlyFeatured: true,
        variant: 'cards',
        theme: 'mist',
      },
      {
        blockType: 'stats',
        items: [
          { value: '18+', label: 'Años de experiencia' },
          { value: '7', label: 'Áreas especializadas' },
          { value: '2', label: 'Sedes en Panamá' },
          { value: 'BR · EU', label: 'Consultoría internacional' },
        ],
      },
      {
        blockType: 'timeline',
        eyebrow: 'Cómo trabajamos',
        title: 'Un método claro, *de principio a fin*',
        items: x.process,
        theme: 'light',
      },
      {
        blockType: 'departments',
        eyebrow: 'Agenda una consultoría',
        title: 'Elige el área *según tu necesidad*',
        intro: 'Agenda directamente con el equipo especializado.',
        action: 'booking',
        theme: 'light',
      },
      {
        blockType: 'tools',
        eyebrow: 'Herramientas',
        title: 'Tu calendario fiscal, *siempre al día*',
        intro:
          'Consulta los próximos vencimientos y haz cálculos rápidos. Si necesitas ayuda, agenda con el área fiscal o de recursos humanos.',
        show: ['calendar', 'itbms', 'xiii'],
        theme: 'mist',
      },
      {
        blockType: 'teamGrid',
        eyebrow: 'Nuestro equipo',
        title: 'Las personas detrás de *nuestra excelencia*',
        limit: 4,
        theme: 'light',
      },
      {
        blockType: 'testimonials',
        eyebrow: 'Casos de éxito',
        title: 'Lo que dicen *nuestros clientes*',
        theme: 'mist',
      },
      {
        blockType: 'features',
        eyebrow: 'Sectores',
        title: 'Acompañamos empresas *de distintas industrias*',
        items: x.industries.map((i) => ({ ...i })),
        theme: 'light',
      },
      {
        blockType: 'gallery',
        eyebrow: 'Cultura MSA',
        title: 'Un equipo que *aprende y crece*',
        intro: c.about.cultura,
        link: { type: 'internal', route: 'cultura-msa', label: 'Conoce nuestra cultura' },
        theme: 'light',
      },
      {
        blockType: 'latestPosts',
        eyebrow: 'Blog',
        title: 'Alertas y *novedades*',
        category: 'all',
        limit: 3,
        theme: 'light',
      },
      {
        blockType: 'faq',
        eyebrow: 'Preguntas frecuentes',
        title: 'Lo que más *nos preguntan*',
        items: x.homeFaq,
        theme: 'mist',
      },
      {
        blockType: 'cta',
        title: '¿Hablamos de *tu empresa*?',
        text: c.contact.intro,
        primary: { type: 'booking', label: 'Agenda una consultoría' },
        secondary: { type: 'whatsapp', label: 'WhatsApp' },
      },
    ],
  },
  {
    slug: 'nosotros',
    title: 'Nosotros',
    layout: [
      {
        blockType: 'hero',
        eyebrow: 'Nuestra historia',
        title: 'Experiencia técnica, *visión estratégica*',
        subtitle: c.about.historia,
        primary: { type: 'internal', route: 'servicios', label: 'Ver servicios' },
        secondary: { type: 'none' },
        size: 'compact',
      },
      {
        blockType: 'features',
        eyebrow: 'Propósito',
        title: 'Misión y *visión*',
        items: [
          { icon: 'compliance', title: 'Misión', text: c.about.mision },
          { icon: 'finance', title: 'Visión', text: c.about.vision },
        ],
        theme: 'light',
      },
      {
        blockType: 'features',
        eyebrow: 'Lo que nos mueve',
        title: 'Nuestros *valores*',
        items: c.about.valores.map((v, i) => ({
          icon: (['shield', 'audit', 'talent', 'finance', 'building', 'compliance', 'labor'] as const)[i],
          title: v,
        })),
        theme: 'mist',
      },
      {
        blockType: 'stats',
        items: [
          { value: '18+', label: 'Años de experiencia' },
          { value: '7', label: 'Áreas especializadas' },
          { value: '2', label: 'Sedes en Panamá' },
          { value: 'BR · EU', label: 'Consultoría internacional' },
        ],
      },
      {
        blockType: 'timeline',
        eyebrow: 'Trayectoria',
        title: 'Una firma que *no deja de crecer*',
        items: x.journey,
        theme: 'light',
      },
      {
        blockType: 'imageText',
        eyebrow: 'Presencia regional',
        title: 'Panamá, Azuero y *el mundo*',
        body: doc(p(c.about.presencia)),
        imagePosition: 'left',
        link: { type: 'internal', route: 'contacto', label: 'Ver sedes y contacto' },
        theme: 'light',
      },
      {
        blockType: 'content',
        eyebrow: 'Cultura organizacional',
        title: 'Aprender, crecer y *trabajar juntos*',
        body: doc(p(c.about.cultura)),
        theme: 'mist',
      },
      {
        blockType: 'content',
        eyebrow: 'Filosofía de trabajo',
        title: 'Relaciones a *largo plazo*',
        body: doc(p(c.about.filosofia)),
        theme: 'light',
      },
      {
        blockType: 'gallery',
        eyebrow: 'Nuestro día a día',
        title: 'Así se vive *MSA*',
        link: { type: 'internal', route: 'cultura-msa', label: 'Cultura MSA' },
        theme: 'mist',
      },
      {
        blockType: 'cta',
        title: 'Conoce al *equipo*',
        text: c.teamIntro,
        primary: { type: 'internal', route: 'equipo', label: 'Ver equipo' },
        secondary: { type: 'booking', label: 'Agenda una consultoría' },
      },
    ],
  },
  {
    slug: 'casos-de-exito',
    title: 'Casos de éxito',
    layout: [
      {
        blockType: 'hero',
        eyebrow: 'Casos de éxito',
        title: 'La confianza de *nuestros clientes*',
        subtitle: c.casesIntro,
        primary: { type: 'booking', label: 'Agenda una consultoría' },
        secondary: { type: 'none' },
        size: 'compact',
      },
      { blockType: 'testimonials', title: 'Testimonios', theme: 'light' },
      {
        blockType: 'stats',
        items: [
          { value: '18+', label: 'Años acompañando empresas' },
          { value: '7', label: 'Áreas especializadas' },
          { value: '2', label: 'Sedes en Panamá' },
          { value: 'BR · EU', label: 'Proyectos internacionales' },
        ],
      },
      {
        blockType: 'features',
        eyebrow: 'Sectores',
        title: 'Experiencia en *distintas industrias*',
        items: x.industries.map((i) => ({ ...i })),
        theme: 'mist',
      },
      {
        blockType: 'cta',
        title: '¿Quieres ser el *próximo caso*?',
        text: c.contact.intro,
        primary: { type: 'booking', label: 'Agenda una consultoría' },
        secondary: { type: 'whatsapp', label: 'Escríbenos por WhatsApp' },
      },
    ],
  },
  {
    slug: 'cultura-msa',
    title: 'Cultura MSA',
    layout: [
      {
        blockType: 'hero',
        eyebrow: 'Cultura MSA',
        title: 'Un equipo que *aprende y crece*',
        subtitle: c.about.cultura,
        primary: { type: 'internal', route: 'equipo', label: 'Conoce al equipo' },
        secondary: { type: 'none' },
        size: 'compact',
      },
      {
        blockType: 'imageText',
        eyebrow: 'Kickoffs',
        title: 'Encuentros *semestrales*',
        body: paragraphs(c.culture.kickoffs),
        imagePosition: 'right',
        link: { type: 'none' },
        theme: 'light',
      },
      {
        blockType: 'gallery',
        eyebrow: 'Galería',
        title: 'Momentos *del equipo*',
        link: { type: 'none' },
        theme: 'light',
      },
      {
        blockType: 'features',
        eyebrow: 'Vida en MSA',
        title: 'Cómo *crecemos juntos*',
        items: c.culture.items.map((it) => ({ ...it, icon: it.icon as IconValue })),
        theme: 'mist',
      },
      {
        blockType: 'latestPosts',
        eyebrow: 'Actividades del equipo',
        title: 'Lo que hacemos *fuera de la oficina*',
        category: 'actividades',
        limit: 6,
        theme: 'light',
      },
    ],
  },
  {
    slug: 'privacidad',
    title: 'Política de privacidad',
    layout: [
      {
        blockType: 'hero',
        eyebrow: 'Ley 81 de 2019',
        title: 'Política de *privacidad*',
        subtitle: 'Cómo tratamos los datos personales que nos compartes a través de este sitio.',
        primary: { type: 'none' },
        secondary: { type: 'none' },
        size: 'compact',
      },
      {
        blockType: 'content',
        title: 'Borrador para revisión del equipo legal',
        body: doc(
          p(
            'MSA Consultores (Mateos Saint Malo & Asociados) es responsable del tratamiento de los datos personales recabados en este sitio, conforme a la Ley 81 de 2019 sobre protección de datos personales de la República de Panamá y su reglamentación.',
          ),
          h('Qué datos recabamos', 'h3'),
          ul([
            'Datos que nos envías en el formulario de contacto: nombre, correo, teléfono, empresa y mensaje.',
            'Datos de la reserva de citas, que se procesan en la plataforma Tilín.',
            'Datos de navegación mediante cookies de analítica, solo si las aceptas.',
          ]),
          h('Para qué los usamos', 'h3'),
          p('Para responder tus consultas, gestionar tus citas y mejorar el sitio. No vendemos ni cedemos tus datos a terceros con fines comerciales.'),
          h('Tus derechos', 'h3'),
          p(
            'Puedes ejercer tus derechos de acceso, rectificación, cancelación, oposición y portabilidad escribiendo a compliance@msaconsultores.com.',
          ),
        ),
        theme: 'light',
      },
    ],
  },
]

/** Carga (o actualiza) el contenido inicial. La usan `pnpm seed` y el arranque con SEED_ON_START=1. */
export async function seedContent(payload: Payload, opts: { adminEmail?: string; adminPassword?: string } = {}) {
  payload.logger.info('Seed: inicio')

  const email = opts.adminEmail
  const password = opts.adminPassword
  if (email && password) {
    const { totalDocs } = await payload.count({ collection: 'users', where: { email: { equals: email } } })
    if (!totalDocs) {
      await payload.create({ collection: 'users', data: { email, password, name: 'Administrador', role: 'admin' } })
      payload.logger.info(`Seed: usuario administrador ${email}`)
    }
  }

  await payload.updateGlobal({
    slug: 'site-settings',
    locale: 'es',
    context: ctx,
    data: {
      phones: c.contact.phones.map((number) => ({ number })),
      email: c.contact.email,
      officeName: c.contact.officeName,
      address: c.contact.address,
      // Por confirmar con MSA.
      hours: 'Lunes a viernes, 8:00 a. m. – 5:00 p. m.',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Oceania+Business+Plaza+Torre+2000+Panam%C3%A1',
      offices: c.contact.offices.map((o) => ({ ...o, status: o.status as 'active' | 'soon' | 'international' })),
      departments: c.contact.departments.map((d) => ({ ...d, icon: d.icon as IconValue })),
      whatsappNumber: c.contact.whatsapp,
      bookingMode: 'contact',
      instagram: c.contact.instagram,
    },
  })

  const serviceIds: Record<string, number> = {}
  for (const [i, s] of c.services.entries()) {
    const extra = x.serviceExtras[s.slug]
    const saved = (await upsert(payload, 'services', { slug: { equals: s.slug } }, {
      ...s,
      // Detalle de EJEMPLO (content-extra.ts) hasta que MSA envíe el listado real por área.
      body: extra?.body ?? null,
      features: extra?.features.map((text) => ({ text })) ?? [],
      faq: extra?.faq ?? [],
      order: (i + 1) * 10,
      featured: true,
    })) as { id: number }
    serviceIds[s.slug] = saved.id
  }

  const groupIds: Record<string, number> = {}
  for (const [i, g] of c.teamGroups.entries()) {
    const saved = (await upsert(payload, 'team-groups', { name: { equals: g.name } }, {
      name: g.name,
      description: g.description,
      order: (i + 1) * 10,
    })) as { id: number }
    groupIds[g.key] = saved.id
  }

  for (const person of c.people) {
    await upsert(payload, 'team', { name: { equals: person.name } }, {
      name: person.name,
      role: person.role,
      group: groupIds[person.group],
      order: person.order,
      languages: ['es'],
    })
  }

  for (const t of c.testimonials) {
    await upsert(payload, 'testimonials', { author: { equals: t.author } }, t)
  }

  for (const post of x.posts) {
    await upsert(payload, 'posts', { slug: { equals: post.slug } }, {
      title: post.title,
      slug: post.slug,
      excerpt: post.excerpt,
      category: post.category,
      publishedAt: post.publishedAt,
      content: post.content,
      relatedService: post.service ? serviceIds[post.service] : null,
      _status: 'published',
    })
  }

  for (const page of pages) {
    await upsert(payload, 'pages', { slug: { equals: page.slug } }, { ...page, _status: 'published' })
  }

  // Versiones en inglés, portugués e italiano del mismo contenido (src/seed/translations/*.json).
  for (const [locale, dict] of Object.entries(translations)) {
    await localizeContent(payload, locale, (text) => dict[text])
    payload.logger.info(`Seed: contenido traducido (${locale})`)
  }

  await payload.updateGlobal({ slug: 'site-settings', data: { seedVersion: SEED_VERSION }, context: ctx })

  payload.logger.info('Seed: listo')
}
