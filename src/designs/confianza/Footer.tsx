// Pie institucional de C · Confianza: columnas (firma, servicios, secciones, oficina con estado y
// accesos de agenda) y línea legal con aviso de carácter informativo.
import Link from 'next/link'
import { CookiePreferencesButton } from '@/components/CookieBanner'
import { Icon } from '@/components/Icon'
import { Logo } from '@/components/Logo'
import { OfficeStatus } from '@/components/live/OfficeStatus'
import { href } from '@/i18n/config'
import { whatsappHref } from '@/lib/links'
import type { Site } from '@/lib/site'
import { copy } from './copy'

export function ConfianzaFooter({ site }: { site: Site }) {
  const { dict, settings, locale } = site
  const t = copy(locale)
  const socials = (['instagram', 'linkedin', 'facebook', 'tiktok', 'youtube'] as const).filter(
    (k) => settings[k],
  )
  const wa = whatsappHref(settings.whatsappNumber, site.whatsappMessage)
  const year = new Date().getFullYear()
  const heading = 'mb-5 text-[0.68rem] font-semibold tracking-[0.14em] text-white/45 uppercase'
  const bookProps = site.booking.external ? { target: '_blank', rel: 'noopener noreferrer' } : {}

  return (
    <footer className="on-dark bg-[#071730] text-white/70">
      <div className="container-site grid grid-cols-2 gap-x-6 gap-y-12 py-14 lg:grid-cols-12 lg:gap-8">
        <div className="col-span-2 lg:col-span-4">
          <Logo className="text-lg text-white" />
          <p className="mt-6 max-w-xs text-sm leading-relaxed">{dict.brand.tagline}</p>
          <p className="mt-2 max-w-xs text-sm leading-relaxed text-white/50">
            {dict.brand.pillars.join(' · ')}
          </p>
          {socials.length > 0 && (
            <div className="mt-7 flex gap-2">
              {socials.map((k) => (
                <a
                  key={k}
                  href={settings[k] as string}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={k}
                  className="grid size-10 place-items-center rounded-ui border border-white/15 text-white transition hover:border-white hover:bg-white hover:text-ink"
                >
                  <Icon name={k} className="size-4" />
                </a>
              ))}
            </div>
          )}
        </div>

        <nav className="col-span-1 lg:col-span-3" aria-label={dict.common.serviceAreas}>
          <p className={heading}>{dict.nav.services}</p>
          <ul className="space-y-2.5 text-sm">
            {site.serviceLinks.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav className="col-span-1 lg:col-span-2" aria-label={dict.footer.sections}>
          <p className={heading}>{dict.footer.sections}</p>
          <ul className="space-y-2.5 text-sm">
            {site.nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <address className="col-span-2 space-y-3 text-sm not-italic lg:col-span-3">
          <p className={heading}>{settings.officeName || dict.contact.mainOffice}</p>
          {settings.address && (
            <p className="leading-relaxed whitespace-pre-line">{settings.address}</p>
          )}
          {settings.phones?.map((p) => (
            <p key={p.id ?? p.number} className="tabular-nums">
              <a href={`tel:${p.number.replace(/[^\d+]/g, '')}`} className="hover:text-white">
                {p.number}
              </a>
            </p>
          ))}
          {settings.email && (
            <p>
              <a
                href={`mailto:${settings.email}`}
                className="[overflow-wrap:anywhere] hover:text-white"
              >
                {settings.email}
              </a>
            </p>
          )}
          <p className="pt-2 text-xs text-white/60">
            <OfficeStatus t={dict.tools} locale={locale} />
          </p>
          <div className="flex flex-wrap gap-2 pt-4">
            <a
              href={site.booking.href}
              {...bookProps}
              data-track="booking-footer"
              className="btn-accent h-10 px-4 text-xs"
            >
              <Icon name="calendar" className="size-4" />
              {dict.nav.book}
            </a>
            {wa && (
              <a
                href={wa}
                target="_blank"
                rel="noopener noreferrer"
                data-track="whatsapp-footer"
                className="btn-glass h-10 px-4 text-xs"
              >
                <Icon name="whatsapp" className="size-4" />
                WhatsApp
              </a>
            )}
          </div>
        </address>
      </div>

      <div className="border-t border-white/10">
        <div className="container-site py-6 text-xs leading-relaxed text-white/45">
          <p className="max-w-4xl">
            {t.disclaimer} {t.dataNote}
          </p>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {year} MSA — Mateos Saint Malo & Asociados. {dict.footer.rights}
            </p>
            <div className="flex gap-5">
              <Link href={href(locale, 'privacidad')} className="hover:text-white">
                {dict.footer.privacy}
              </Link>
              <CookiePreferencesButton label={dict.footer.cookies} />
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
