import type { Metadata, Viewport } from 'next'
import { CookieBanner } from '@/components/CookieBanner'
import { isStaging } from '@/lib/env'
import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { WhatsAppFloat, WhatsAppProvider } from '@/components/WhatsApp'
import { MotionObserver } from '@/components/motion/MotionObserver'
import { OrganizationJsonLd } from '@/components/StructuredData'
import { PreviewBar } from '@/components/PreviewBar'
import { draftMode } from 'next/headers'
import { design } from '@/designs/registry'
import { href, localeTags } from '@/i18n'
import { getSite } from '@/lib/site'
import '../globals.css'

// Caché (ISR): cada página se genera en la primera visita y se guarda. Se regenera sola cada hora
// (los "próximos vencimientos" cambian con la fecha) y al instante cuando alguien guarda en el panel
// (src/lib/revalidate.ts). En el build no hay base de datos, así que no se pregenera nada.
export const revalidate = 3600

export function generateStaticParams() {
  return []
}

export const viewport: Viewport = { themeColor: '#030823', width: 'device-width', initialScale: 1 }

export async function generateMetadata({ params }: LayoutProps<'/[locale]'>): Promise<Metadata> {
  const { locale } = await params
  const { dict } = await getSite(locale)
  const base = process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000'
  return {
    metadataBase: new URL(base),
    title: { default: dict.meta.defaultTitle, template: `%s · ${dict.meta.siteName}` },
    description: dict.meta.defaultDescription,
    openGraph: { siteName: dict.meta.siteName, locale: localeTags[locale as keyof typeof localeTags], type: 'website' },
    icons: { icon: '/favicon.svg' },
    // Entorno de prueba (fotos y contenido de ejemplo): fuera de los buscadores.
    ...(isStaging ? { robots: { index: false, follow: false } } : {}),
  }
}

export default async function LocaleLayout({ children, params }: LayoutProps<'/[locale]'>) {
  const { locale: param } = await params
  const site = await getSite(param)
  const { locale, dict, settings, nav, booking } = site
  const DesignFooter = design.Footer
  const preview = (await draftMode()).isEnabled

  return (
    <html lang={localeTags[locale]} data-design="cercana">
      <body>
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-dot focus:bg-white focus:px-4 focus:py-2 focus:text-ink"
        >
          {dict.nav.skipToContent}
        </a>
        <WhatsAppProvider number={settings.whatsappNumber} defaultMessage={site.whatsappMessage}>
          <Header
            locale={locale}
            items={nav}
            booking={booking}
            labels={{
              book: dict.nav.book,
              menu: dict.nav.menu,
              close: dict.nav.close,
              language: dict.nav.language,
              home: dict.nav.home,
              allServices: dict.common.allServices,
              servicesIntro: dict.services.intro,
            }}
          />
          <main id="contenido" className="overflow-x-clip">
            {children}
          </main>
          {DesignFooter ? (
            <DesignFooter site={site} />
          ) : (
            <Footer locale={locale} dict={dict} settings={settings} nav={nav} services={site.serviceLinks} />
          )}
          <WhatsAppFloat
            label={dict.common.writeWhatsApp}
            title={dict.common.whatsappTitle}
            subtitle={dict.common.whatsappSubtitle}
          />
        </WhatsAppProvider>
        {preview && (
          <PreviewBar
            serverURL={process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000'}
            label={dict.preview.label}
            exit={dict.preview.exit}
          />
        )}
        <OrganizationJsonLd site={site} />
        <MotionObserver />
        <CookieBanner gaId={settings.gaId} privacyHref={href(locale, 'privacidad')} labels={dict.cookies} />
      </body>
    </html>
  )
}
