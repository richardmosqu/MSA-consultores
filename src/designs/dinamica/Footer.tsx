// Pie de la propuesta D: gran "¿HABLAMOS?" condensado en azul hielo sobre el degradado de marca,
// accesos para agendar / escribir, enlaces, redes y datos de contacto.
import Link from 'next/link'
import { CookiePreferencesButton } from '@/components/CookieBanner'
import { Icon } from '@/components/Icon'
import { Logo } from '@/components/Logo'
import { href } from '@/i18n'
import { whatsappHref } from '@/lib/links'
import type { Site } from '@/lib/site'
import { copyFor } from './copy'
import { OfficeChip } from './Live'
import { ArrowBox, SmartLink } from './ui'

export function DinamicaFooter({ site }: { site: Site }) {
  const { dict, settings, nav, serviceLinks, locale, booking } = site
  const c = copyFor(locale).footer
  const socials = (['instagram', 'linkedin', 'facebook', 'tiktok', 'youtube'] as const).filter((k) => settings[k])
  const wa = whatsappHref(settings.whatsappNumber, site.whatsappMessage)
  const year = new Date().getFullYear()
  const label = 'mb-5 text-[0.7rem] font-semibold tracking-[0.16em] text-white/45 uppercase'
  const phone = settings.phones?.[0]?.number

  return (
    <footer className="dn-grad on-dark relative overflow-hidden text-white">
      <div aria-hidden className="dn-orbits" />
      <div className="container-site relative pt-20 sm:pt-28">
        <OfficeChip t={dict.tools} locale={locale} />
        <h2 className="dn-mega mt-6 font-display font-bold break-words text-pop uppercase">
          {c.talk}
        </h2>
        <div className="mt-10 grid gap-3 md:grid-cols-3">
          <SmartLink link={booking} track="booking-footer" className="group flex items-center justify-between gap-6 rounded-[22px] bg-pop p-4 pl-6 text-ink transition hover:brightness-95">
            <span className="font-display text-2xl leading-none font-bold uppercase">{dict.nav.book}</span>
            <ArrowBox tone="ink" size="md" />
          </SmartLink>
          {wa && (
            <a
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              data-track="whatsapp-footer"
              className="group flex items-center justify-between gap-6 rounded-[22px] bg-white/[0.07] p-4 pl-6 ring-1 ring-white/15 transition hover:bg-white/[0.12]"
            >
              <span className="flex items-center gap-3 font-semibold">
                <Icon name="whatsapp" className="size-5 text-pop" />
                {c.write}
              </span>
              <Icon name="arrowUpRight" className="size-5 transition group-hover:rotate-45" />
            </a>
          )}
          {phone && (
            <a
              href={`tel:${phone.replace(/[^\d+]/g, '')}`}
              className="group flex items-center justify-between gap-6 rounded-[22px] bg-white/[0.07] p-4 pl-6 ring-1 ring-white/15 transition hover:bg-white/[0.12]"
            >
              <span className="flex items-center gap-3 font-semibold">
                <Icon name="phone" className="size-5 text-pop" />
                {c.call} · {phone}
              </span>
              <Icon name="arrowUpRight" className="size-5 transition group-hover:rotate-45" />
            </a>
          )}
        </div>

        <div className="mt-16 grid gap-10 border-t border-white/10 pt-12 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href={`/${locale}`} aria-label={dict.nav.home} className="inline-block text-lg text-white">
              <Logo />
            </Link>
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-white/65">{dict.brand.tagline}</p>
            {socials.length > 0 && (
              <div className="mt-8">
                <p className={label}>{dict.footer.followUs}</p>
                <div className="flex gap-2">
                  {socials.map((k) => (
                    <a
                      key={k}
                      href={settings[k] as string}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={k}
                      className="grid size-11 place-items-center rounded-[14px] bg-white/10 text-white transition hover:bg-pop hover:text-ink"
                    >
                      <Icon name={k} className="size-4" />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          <nav className="lg:col-span-3" aria-label={dict.common.serviceAreas}>
            <p className={label}>{dict.nav.services}</p>
            <ul className="space-y-2.5 text-sm text-white/70">
              {serviceLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="transition hover:text-pop">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="lg:col-span-2" aria-label={dict.footer.sections}>
            <p className={label}>{dict.footer.sections}</p>
            <ul className="space-y-2.5 text-sm text-white/70">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="transition hover:text-pop">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <address className="space-y-3 text-sm text-white/70 not-italic lg:col-span-3">
            <p className={label}>{dict.nav.contact}</p>
            {settings.address && <p className="leading-relaxed whitespace-pre-line">{settings.address}</p>}
            {settings.phones?.map((p) => (
              <p key={p.id ?? p.number}>
                <a href={`tel:${p.number.replace(/[^\d+]/g, '')}`} className="hover:text-pop">
                  {p.number}
                </a>
              </p>
            ))}
            {settings.email && (
              <p>
                <a href={`mailto:${settings.email}`} className="[overflow-wrap:anywhere] hover:text-pop">
                  {settings.email}
                </a>
              </p>
            )}
            {settings.hours && <p className="text-white/50">{settings.hours}</p>}
          </address>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 py-6 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} MSA — Mateos Saint Malo & Asociados. {dict.footer.rights}
          </p>
          <div className="flex flex-wrap gap-5">
            <Link href={href(locale, 'privacidad')} className="hover:text-white">
              {dict.footer.privacy}
            </Link>
            <CookiePreferencesButton label={dict.footer.cookies} />
            <a href="#contenido" className="hover:text-white">
              ↑ {c.top}
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
