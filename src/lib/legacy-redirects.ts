// Redirecciones permanentes (301) desde las direcciones del sitio anterior de MSA (WordPress) a las nuevas,
// para no perder lo que Google ya tiene indexado ni los enlaces que circulan (contrato, Anexo A, punto 10).
//
// El sitio anterior no respondía al revisarlo (dic 2026: error crítico de WordPress), así que la lista parte de
// las direcciones habituales. Al lanzar: en Search Console del dominio → "Páginas", copiar las URLs indexadas
// que den 404 en el sitio nuevo y agregarlas aquí (una línea cada una, sin barra final).

const map: Record<string, string> = {
  '/inicio': '/es',
  '/home': '/es',
  '/quienes-somos': '/es/nosotros',
  '/sobre-nosotros': '/es/nosotros',
  '/acerca-de': '/es/nosotros',
  '/acerca-de-nosotros': '/es/nosotros',
  '/about': '/en/about',
  '/about-us': '/en/about',
  '/nuestro-equipo': '/es/equipo',
  '/team': '/en/team',
  '/nuestros-servicios': '/es/servicios',
  '/services': '/en/services',
  '/contactenos': '/es/contacto',
  '/contactanos': '/es/contacto',
  '/contact': '/en/contact',
  '/contact-us': '/en/contact',
  '/noticias': '/es/blog',
  '/actividades': '/es/cultura-msa',
  '/feed': '/es/blog',
  '/news': '/en/blog',
  '/politica-de-privacidad': '/es/privacidad',
  '/aviso-de-privacidad': '/es/privacidad',
  '/privacy-policy': '/en/privacy',
}

/** Destino nuevo para una dirección del sitio anterior, o null si no hay que redirigir. */
export function legacyRedirect(pathname: string, search: URLSearchParams): string | null {
  const clean = (pathname.replace(/\/+$/, '') || '/').toLowerCase()
  // Enlaces internos de WordPress (/?p=123, /?page_id=45, /?cat=…) → inicio.
  if (clean === '/' && ['p', 'page_id', 'cat', 'tag', 'author'].some((k) => search.has(k))) return '/es'
  // Categorías y etiquetas de WordPress → blog.
  if (/^\/(category|categoria|tag|etiqueta)(\/|$)/.test(clean)) return '/es/blog'
  return map[clean] ?? null
}
