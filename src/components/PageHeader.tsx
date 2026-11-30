import { Breadcrumbs, type Crumb } from './Breadcrumbs'
import { ImpactoDecor } from './Decor'
import { Highlight } from './Highlight'
import { Photo } from './Photo'
import type { DemoPhotoKey } from '@/lib/demo-photos'
import { demoPhoto } from '@/lib/demo-photos'

/** Cabecera de páginas internas: marco azul noche redondeado, sobrio. */
export function PageHeader({
  eyebrow,
  title,
  intro,
  breadcrumbs,
  photo,
  children,
}: {
  eyebrow?: string | null
  title: string
  intro?: string | null
  breadcrumbs?: Crumb[]
  /** Foto de fondo de ejemplo (src/lib/demo-photos.ts) */
  photo?: DemoPhotoKey
  children?: React.ReactNode
}) {
  return (
    <section className="pt-2 sm:pt-3">
      <div className="hero-frame frame on-dark relative isolate overflow-hidden bg-ink text-white">
        {demoPhoto(photo) ? (
          <div className="hero-media absolute inset-0 -z-10">
            <Photo demo={photo} priority className="ken-burns opacity-60" />
            <div className="hero-overlay absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-ink/30" />
          </div>
        ) : (
          <Glow />
        )}
        <ImpactoDecor />
        <div className="container-site relative pt-32 pb-14 sm:pt-40 sm:pb-20">
          <div className="max-w-3xl animate-rise">
            {breadcrumbs && <Breadcrumbs items={breadcrumbs} />}
            {eyebrow && <p className="pill-label-dark mb-5">{eyebrow}</p>}
            <h1 className="display-lg text-white">
              <Highlight text={title} dark />
            </h1>
            {intro && <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg">{intro}</p>}
            {children}
          </div>
        </div>
      </div>
    </section>
  )
}

/** Único recurso decorativo: un halo azul muy suave en la esquina. */
export function Glow() {
  return (
    <div
      aria-hidden
      className="glow pointer-events-none absolute -top-1/3 -right-1/4 -z-10 size-[70vmax] rounded-dot bg-[radial-gradient(closest-side,rgba(36,84,245,0.35),transparent)]"
    />
  )
}
