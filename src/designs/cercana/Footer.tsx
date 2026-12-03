// Pie de página de B · Cercana: panel azul noche redondeado. Arriba, una franja tipo "newsletter"
// que lleva la consulta escrita directo a WhatsApp (funciona sin JavaScript: es un formulario GET a
// wa.me). Debajo, marca, áreas, secciones y contacto con el estado de la oficina.
import Link from 'next/link'
import { ButtonLink } from '@/components/ButtonLink'
import { CookiePreferencesButton } from '@/components/CookieBanner'
import { Highlight } from '@/components/Highlight'
import { Icon } from '@/components/Icon'
import { Logo } from '@/components/Logo'
import { OfficeStatus } from '@/components/live/OfficeStatus'
import { href } from '@/i18n/config'
import type { Site } from '@/lib/site'
import { copyFor } from './copy'

export function CercanaFooter({ site }: { site: Site }) {
  const { dict, settings, locale, nav } = site
  const c = copyFor(locale)
  const socials = (['instagram', 'linkedin', 'facebook', 'tiktok', 'youtube'] as const).filter((k) => settings[k])
  const waNumber = (settings.whatsappNumber ?? '').replace(/\D/g, '')
  const year = new Date().getFullYear()
  const heading = 'mb-5 text-[0.68rem] font-semibold tracking-[0.14em] text-white/65 uppercase'

  return (
    <footer className="pt-2 pb-2 sm:pt-3 sm:pb-3">
      <div className="c-footer frame on-dark relative isolate overflow-hidden bg-ink text-white/70">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-56 -right-40 -z-10 size-[44rem] rounded-full bg-[radial-gradient(closest-side,rgba(36,84,245,0.28),transparent)]"
        />
        <div className="container-site pt-8 sm:pt-12">
          {/* Consulta rápida → WhatsApp */}
          <div className="grid gap-8 rounded-card bg-white/[0.05] p-6 ring-1 ring-white/10 sm:p-9 lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="lg:col-span-6">
              <OfficeStatus t={dict.tools} locale={locale} className="text-xs font-medium text-white/80" />
              <p className="display-md mt-4 text-white">
                <Highlight text={c.quickTitle} dark />
              </p>
              <p className="mt-3 max-w-md text-sm leading-relaxed">{c.quickText}</p>
            </div>
            <div className="lg:col-span-6">
              {waNumber ? (
                <form
                  action={`https://wa.me/${waNumber}`}
                  method="get"
                  target="_blank"
                  className="flex items-center gap-1.5 rounded-dot bg-white p-1.5 pl-5 shadow-[0_20px_40px_-24px_rgba(0,0,0,0.6)] focus-within:ring-4 focus-within:ring-accent/40"
                  data-track="footer-whatsapp"
                >
                  <label htmlFor="c-quick" className="sr-only">
                    {c.quickTitle}
                  </label>
                  <input
                    id="c-quick"
                    name="text"
                    required
                    placeholder={c.quickPlaceholder}
                    autoComplete="off"
                    className="h-11 min-w-0 flex-1 bg-transparent text-sm text-ink placeholder:text-muted/70 focus:outline-none"
                  />
                  <button type="submit" className="btn h-11 shrink-0 gap-2 bg-whatsapp px-4 text-ink hover:brightness-105 sm:px-5">
                    <Icon name="whatsapp" className="size-4.5" />
                    <span className="hidden sm:inline">{c.quickSend}</span>
                    <span className="sr-only sm:hidden">{c.quickSend}</span>
                  </button>
                </form>
              ) : (
                <ButtonLink link={site.booking} label={dict.nav.book} variant="light" />
              )}
              <p className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 px-2 text-xs text-white/55">
                <span>{c.responseTime}</span>
                <span aria-hidden>·</span>
                <a
                  href={site.booking.href}
                  {...(site.booking.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  data-track="booking-footer"
                  className="inline-flex items-center gap-1 font-semibold text-white hover:underline"
                >
                  {c.orBook}
                  <Icon name="arrowUpRight" className="size-3.5" />
                </a>
              </p>
            </div>
          </div>

          <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-12 lg:gap-12 lg:py-16">
            <div className="sm:col-span-2 lg:col-span-4">
              <Logo className="text-lg text-white" />
              <p className="mt-6 max-w-xs text-sm leading-relaxed">{dict.brand.tagline}</p>
              {socials.length > 0 && (
                <div className="mt-8">
                  <p className={heading}>{c.followUs}</p>
                  <div className="flex gap-2">
                    {socials.map((k) => (
                      <a
                        key={k}
                        href={settings[k] as string}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={k}
                        className="grid size-11 place-items-center rounded-dot bg-white/[0.07] text-white ring-1 ring-white/10 transition hover:bg-white hover:text-ink"
                      >
                        <Icon name={k} className="size-4" />
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <nav className="lg:col-span-3" aria-label={dict.common.serviceAreas}>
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

            <nav className="lg:col-span-2" aria-label={dict.footer.sections}>
              <p className={heading}>{dict.footer.sections}</p>
              <ul className="space-y-2.5 text-sm">
                {nav.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="transition hover:text-white">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <address className="space-y-4 text-sm not-italic sm:col-span-2 lg:col-span-3">
              <p className={heading}>{dict.nav.contact}</p>
              {settings.address && (
                <p className="flex gap-3">
                  <Icon name="pin" className="mt-0.5 size-4 shrink-0 text-white/50" />
                  <span className="whitespace-pre-line leading-relaxed">{settings.address}</span>
                </p>
              )}
              {settings.phones && settings.phones.length > 0 && (
                <p className="flex gap-3">
                  <Icon name="phone" className="mt-0.5 size-4 shrink-0 text-white/50" />
                  <span className="flex flex-col gap-1">
                    {settings.phones.map((p) => (
                      <a key={p.id ?? p.number} href={`tel:${p.number.replace(/[^\d+]/g, '')}`} className="inline-block py-1 hover:text-white">
                        {p.number}
                      </a>
                    ))}
                  </span>
                </p>
              )}
              {settings.email && (
                <p className="flex gap-3">
                  <Icon name="mail" className="mt-0.5 size-4 shrink-0 text-white/50" />
                  <a href={`mailto:${settings.email}`} className="[overflow-wrap:anywhere] hover:text-white">
                    {settings.email}
                  </a>
                </p>
              )}
              <p className="flex gap-3">
                <Icon name="clock" className="mt-0.5 size-4 shrink-0 text-white/50" />
                <span>{settings.hours || dict.tools.officeHours}</span>
              </p>
            </address>
          </div>

          <div className="flex flex-col gap-3 border-t border-white/10 py-6 text-xs text-white/65 sm:flex-row sm:items-center sm:justify-between">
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
