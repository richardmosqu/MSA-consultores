import { ImageResponse } from 'next/og'
import { getDictionary, isLocale } from '@/i18n'

// Imagen para compartir (WhatsApp, LinkedIn, Facebook…) cuando una página no tiene foto propia.
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'
export const alt = 'MSA Consultores'

export default async function Image({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  const dict = getDictionary(isLocale(locale) ? locale : 'es')
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 80px',
          background: 'linear-gradient(135deg, #0c1a47 0%, #172a66 55%, #2454f5 140%)',
          color: 'white',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
          <div style={{ fontSize: 88, fontWeight: 700, letterSpacing: 2, fontFamily: 'serif' }}>MSA</div>
          <div style={{ width: 2, height: 84, background: 'rgba(255,255,255,0.6)' }} />
          <div style={{ display: 'flex', flexDirection: 'column', fontSize: 28, lineHeight: 1.15, fontFamily: 'serif', opacity: 0.9 }}>
            <span>Mateos</span>
            <span>Saint Malo</span>
            <span>& Asociados</span>
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
          <div style={{ fontSize: 60, fontWeight: 700, lineHeight: 1.08, maxWidth: 980 }}>{dict.brand.tagline}</div>
          <div style={{ fontSize: 28, opacity: 0.75, maxWidth: 980 }}>{dict.brand.pillars.join(' · ')}</div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, fontSize: 24, opacity: 0.85 }}>
          <div style={{ width: 14, height: 14, borderRadius: 7, background: '#7fa6ff' }} />
          {dict.meta.siteName} · {dict.brand.location}
        </div>
      </div>
    ),
    size,
  )
}
