import type { Site } from '@/lib/site'
import { officeHours } from '@/lib/tax-calendar'

const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
const hh = (h: number) => `${String(h).padStart(2, '0')}:00`

/**
 * Datos estructurados de la firma (schema.org) para Google: nombre, contacto, dirección, horario,
 * redes e idiomas. Salen de Ajustes del sitio, así que se actualizan solos al editar el panel.
 */
export function OrganizationJsonLd({ site }: { site: Site }) {
  const base = (process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000').replace(/\/$/, '')
  const s = site.settings
  const data = {
    '@context': 'https://schema.org',
    '@type': ['AccountingService', 'ProfessionalService'],
    '@id': `${base}/#firma`,
    name: site.dict.meta.siteName,
    alternateName: 'Mateos Saint Malo & Asociados',
    slogan: site.dict.brand.tagline,
    description: site.dict.meta.defaultDescription,
    url: `${base}/${site.locale}`,
    image: `${base}/${site.locale}/opengraph-image`,
    telephone: s.phones?.[0]?.number,
    email: s.email || undefined,
    address: s.address
      ? {
          '@type': 'PostalAddress',
          streetAddress: s.address.split('\n').reverse().join(', '),
          addressLocality: 'Panamá',
          addressCountry: 'PA',
        }
      : undefined,
    areaServed: { '@type': 'Country', name: 'Panamá' },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: officeHours.days.map((d) => days[d]),
        opens: hh(officeHours.open),
        closes: hh(officeHours.close),
      },
    ],
    knowsLanguage: ['es', 'en', 'pt', 'it'],
    sameAs: [s.instagram, s.linkedin, s.facebook, s.tiktok, s.youtube].filter(Boolean),
    makesOffer: site.serviceLinks.map((l) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: l.label, description: l.summary || undefined, url: `${base}${l.href}` },
    })),
  }
  return (
    <script
      type="application/ld+json"
      // JSON seguro dentro de <script>: se escapan los "<".
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  )
}
