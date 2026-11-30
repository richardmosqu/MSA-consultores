// Pie de A · Impacto: lema en mayúsculas gigantes, estado de la oficina, agenda y navegación.
import Link from 'next/link'
import { href } from '@/i18n/config'
import type { Site } from '@/lib/site'
import { whatsappHref } from '@/lib/links'
import { CookiePreferencesButton } from '@/components/CookieBanner'
import { Icon } from '@/components/Icon'
import { Logo } from '@/components/Logo'
import { OfficeStatus } from '@/components/live/OfficeStatus'
import { BookButtons } from './cards'
import { copyFor } from './copy'
import { Dots, Label } from './ui'

export function ImpactoFooter({ site }: { site: Site }) {
  const { dict, settings, locale, nav } = site
  const c = copyFor(locale)
  const socials = (['instagram', 'linkedin', 'facebook', 'tiktok', 'youtube'] as const).filter((k) => settings[k])
  const wa = whatsappHref(settings.whatsappNumber, site.whatsappMessage)
  const year = new Date().getFullYear()
  const heading = 'mb-5 text-[0.62rem] font-extrabold tracking-[0.22em] text-[#1aa3ff] uppercase'
  const link = 'text-sm text-white/70 transition hover:text-white'

  return (
    <footer className="imp-footer imp-dark on-dark relative isolate overflow-clip border-t border-white/10 bg-ink text-white">
      <Dots className="imp-fade-dots -top-24 -left-24 h-96 w-96 text-[#1aa3ff]/25" />

      <div className="container-site relative pt-20 pb-12 sm:pt-28">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Label dark>{c.footerKicker}</Label>
            <p className="imp-display mt-6 text-[2.1rem] sm:text-6xl lg:text-[4.75rem]">{dict.brand.tagline}</p>
          </div>
          <div className="flex flex-col items-start gap-5 lg:col-span-4 lg:items-end">
            <OfficeStatus
              t={dict.tools}
              locale={locale}
              className="border border-white/15 px-3.5 py-2.5 text-[0.6rem] font-bold tracking-[0.14em] text-white/80 uppercase"
            />
            <BookButtons booking={site.booking} wa={wa} bookLabel={dict.nav.book} waLabel="WhatsApp" className="lg:justify-end" />
          </div>
        </div>

        <div className="mt-16 grid gap-12 border-t border-white/10 pt-14 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Logo className="text-lg text-white" />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-white/60">{dict.meta.defaultDescription}</p>
            {socials.length > 0 && (
              <div className="mt-8 flex gap-1.5">
                {socials.map((k) => (
                  <a
                    key={k}
                    href={settings[k] as string}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={k}
                    className="grid size-11 place-items-center bg-white/[0.08] text-white transition hover:bg-accent"
                  >
                    <Icon name={k} className="size-4.5" />
                  </a>
                ))}
              </div>
            )}
          </div>

          <nav className="lg:col-span-3" aria-label={dict.common.serviceAreas}>
            <p className={heading}>{dict.nav.services}</p>
            <ul className="space-y-2.5">
              {site.serviceLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={link}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="lg:col-span-2" aria-label={dict.footer.sections}>
            <p className={heading}>{dict.footer.sections}</p>
            <ul className="space-y-2.5">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={link}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <address className="space-y-3 not-italic lg:col-span-3">
            <p className={heading}>{dict.nav.contact}</p>
            {settings.address && <p className="text-sm leading-relaxed whitespace-pre-line text-white/70">{settings.address}</p>}
            {settings.phones?.map((p) => (
              <p key={p.id ?? p.number}>
                <a href={`tel:${p.number.replace(/[^\d+]/g, '')}`} className={link}>
                  {p.number}
                </a>
              </p>
            ))}
            {settings.email && (
              <p>
                <a href={`mailto:${settings.email}`} className={`${link} [overflow-wrap:anywhere]`}>
                  {settings.email}
                </a>
              </p>
            )}
          </address>
        </div>
      </div>

      <div className="relative border-t border-white/10">
        <div className="container-site flex flex-col gap-3 py-6 text-[0.6rem] font-bold tracking-[0.14em] text-white/50 uppercase sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} MSA — Mateos Saint Malo & Asociados. {dict.footer.rights}
          </p>
          <div className="flex gap-6 text-left">
            <Link href={href(locale, 'privacidad')} className="hover:text-white">
              {dict.footer.privacy}
            </Link>
            <CookiePreferencesButton label={dict.footer.cookies} />
          </div>
        </div>
      </div>
    </footer>
  )
}
