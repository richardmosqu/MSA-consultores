import type { Metadata, Viewport } from 'next'
import { CookieBanner } from '@/components/CookieBanner'
import { DesignSwitcher } from '@/components/DesignSwitcher'
import { demoMode } from '@/lib/designs'
import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { WhatsAppFloat, WhatsAppProvider } from '@/components/WhatsApp'
import { MotionObserver } from '@/components/motion/MotionObserver'
import { loadDesign } from '@/designs/registry'
import { href, localeTags } from '@/i18n'
import { getSite } from '@/lib/site'
import '../globals.css'

// Fase de propuestas: cada visita se arma con la propuesta de diseño elegida (cookie), así que el
// sitio se renderiza por petición. Cuando MSA elija, se vuelve a caché (ISR): revalidate = 3600 y
// generateStaticParams = [] en este layout y en las páginas con [slug]. Ver docs/propuestas.
export const dynamic = 'force-dynamic'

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
    // Demo de propuestas (fotos de ejemplo): fuera de los buscadores.
    ...(demoMode ? { robots: { index: false, follow: false } } : {}),
  }
}

export default async function LocaleLayout({ children, params }: LayoutProps<'/[locale]'>) {
  const { locale: param } = await params
  const site = await getSite(param)
  const { locale, dict, settings, nav, booking } = site
  const design = await loadDesign(site.design)
  const DesignFooter = design.Footer

  return (
    <html lang={localeTags[locale]} data-design={site.design}>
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
        {(demoMode || site.designChosen) && <DesignSwitcher locale={locale} current={site.design} />}
        <MotionObserver />
        <CookieBanner gaId={settings.gaId} privacyHref={href(locale, 'privacidad')} labels={dict.cookies} />
      </body>
    </html>
  )
}
