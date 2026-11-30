import type { Metadata } from 'next'
import Image from 'next/image'
import { Icon } from '@/components/Icon'
import { PageHeader } from '@/components/PageHeader'
import { designs } from '@/lib/designs'
import { getSite } from '@/lib/site'

// Página de presentación de las propuestas de diseño (solo para la revisión con MSA; no se indexa).
// Se borra cuando MSA elija la propuesta.
export const metadata: Metadata = {
  title: 'Propuestas de diseño',
  robots: { index: false, follow: false },
}

export default async function ProposalsPage({ params }: PageProps<'/[locale]/propuestas'>) {
  const site = await getSite((await params).locale)
  const home = `/${site.locale}`

  return (
    <>
      <PageHeader
        eyebrow="Sitio web · MSA Consultores"
        title="Cuatro *propuestas de diseño*"
        intro="Mismo contenido, misma navegación y mismas funciones; cambia la personalidad. Abre cada propuesta y recorre el sitio: con el selector de abajo puedes cambiar de propuesta en cualquier página."
      />
      <section className="py-14 sm:py-20">
        <div className="container-site grid gap-6 md:grid-cols-2">
          {designs.map((d) => (
            // Enlace normal (no <Link>) para que la página se recargue y aplique la propuesta antes de pintarse.
            <a
              key={d.id}
              href={`${home}?diseno=${d.id}`}
              className="group flex flex-col overflow-hidden rounded-card bg-surface p-3 transition hover:-translate-y-0.5"
            >
              <div className="relative aspect-[16/10] overflow-hidden rounded-card-sm bg-white ring-1 ring-line">
                <Image
                  src={`/propuestas/${d.letter.toLowerCase()}-hero.jpg`}
                  alt={`Propuesta ${d.letter} · ${d.name}`}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover object-top transition duration-500 group-hover:scale-[1.02]"
                />
              </div>
              <div className="flex flex-1 flex-col p-4 sm:p-5">
                <div className="flex items-center gap-3">
                  <span className="grid size-9 place-items-center rounded-dot bg-ink font-display text-sm text-white">
                    {d.letter}
                  </span>
                  <h2 className="font-display text-2xl text-ink">{d.name}</h2>
                </div>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{d.summary}</p>
                <p className="mt-2 text-sm text-ink">
                  <span className="font-semibold">Ideal si</span> {d.ideal}
                </p>
                <span className="btn-accent mt-6 self-start">
                  Ver propuesta {d.letter}
                  <Icon name="arrowUpRight" className="size-4" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </section>
    </>
  )
}
