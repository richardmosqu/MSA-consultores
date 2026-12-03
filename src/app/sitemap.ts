import type { MetadataRoute } from 'next'
import { builderRoutes, href, locales, localeTags, type Locale, type RouteKey } from '@/i18n/config'
import { getPageBySlug, getPosts, getServices } from '@/lib/payload'

// Mapa del sitio en los 4 idiomas, con las versiones alternativas de cada página (hreflang).
// Se arma en cada petición: en el build no hay base de datos.
export const dynamic = 'force-dynamic'

const base = (process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000').replace(/\/$/, '')

const entry = (
  route: RouteKey | '',
  rest: string[],
  opts: { lastModified?: string | null; priority?: number; changeFrequency?: MetadataRoute.Sitemap[number]['changeFrequency'] },
): MetadataRoute.Sitemap =>
  locales.map((locale) => ({
    url: base + href(locale, route, ...rest),
    lastModified: opts.lastModified ? new Date(opts.lastModified) : undefined,
    changeFrequency: opts.changeFrequency,
    priority: opts.priority,
    alternates: {
      languages: Object.fromEntries(locales.map((l) => [localeTags[l], base + href(l, route, ...rest)])),
    },
  }))

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const es: Locale = 'es'
  const [services, posts, ...pages] = await Promise.all([
    getServices(es),
    getPosts(es, { limit: 500 }),
    ...builderRoutes.map((slug) => getPageBySlug(slug, es)),
  ])

  const fixed: [RouteKey | '', number][] = [
    ['', 1],
    ['servicios', 0.9],
    ['equipo', 0.7],
    ['blog', 0.7],
    ['contacto', 0.8],
  ]

  return [
    ...fixed.flatMap(([route, priority]) => entry(route, [], { priority, changeFrequency: 'weekly' })),
    ...builderRoutes.flatMap((slug, i) =>
      pages[i] ? entry(slug, [], { lastModified: pages[i]?.updatedAt, priority: slug === 'privacidad' ? 0.2 : 0.6 }) : [],
    ),
    ...services.flatMap((s) =>
      s.slug ? entry('servicios', [s.slug], { lastModified: s.updatedAt, priority: 0.8, changeFrequency: 'monthly' }) : [],
    ),
    ...posts.flatMap((p) => (p.slug ? entry('blog', [p.slug], { lastModified: p.updatedAt, priority: 0.5 }) : [])),
  ]
}
