import type { MetadataRoute } from 'next'
import { isStaging } from '@/lib/env'

// En el entorno de prueba nada se indexa; en producción todo menos el panel y la API.
export default function robots(): MetadataRoute.Robots {
  const base = (process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000').replace(/\/$/, '')
  if (isStaging) return { rules: { userAgent: '*', disallow: '/' } }
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/admin', '/api'] },
    sitemap: `${base}/sitemap.xml`,
    host: base,
  }
}
