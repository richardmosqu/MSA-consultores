// Vista previa desde el panel: arma la ruta pública de un documento y el enlace que activa el modo
// borrador (src/app/(frontend)/next/preview). Lo usan la configuración de Payload y las colecciones.
import { builderRoutes, href, isLocale, type Locale, type RouteKey } from '../i18n/config'

type Doc = Record<string, unknown> | null | undefined
export type PreviewCollection = 'pages' | 'services' | 'posts'

const serverURL = () => (process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000').replace(/\/$/, '')

/** Ruta pública de un documento en un idioma: /es, /en/about, /pt/servicos/auditoria, /it/blog/… */
export function publicPath(collection: PreviewCollection, doc: Doc, localeCode?: string | null): string | null {
  const slug = typeof doc?.slug === 'string' ? doc.slug : ''
  const locale: Locale = isLocale(localeCode) ? localeCode : 'es'
  if (!slug) return null
  if (collection === 'services') return href(locale, 'servicios', slug)
  if (collection === 'posts') return href(locale, 'blog', slug)
  if (slug === 'inicio') return href(locale)
  if ((builderRoutes as readonly string[]).includes(slug)) return href(locale, slug as RouteKey)
  return href(locale, '', slug)
}

/** Enlace que activa el modo borrador y lleva a la página (solo funciona con sesión iniciada en el panel). */
export function previewURL(collection: PreviewCollection, doc: Doc, localeCode?: string | null): string | null {
  const path = publicPath(collection, doc, localeCode)
  return path ? `${serverURL()}/next/preview?path=${encodeURIComponent(path)}` : null
}
