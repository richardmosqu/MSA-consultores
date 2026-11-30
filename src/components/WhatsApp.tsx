'use client'

import { createContext, useContext, useEffect, useState } from 'react'
import { Icon } from './Icon'

// El botón flotante vive en el layout; cada página puede cambiar el mensaje precargado
// (servicio, persona del equipo, artículo) con <WhatsAppMessage message="…" />.

type Ctx = { number: string; message: string; setMessage: (m: string | null) => void }
const WhatsAppContext = createContext<Ctx | null>(null)

export function WhatsAppProvider({
  number,
  defaultMessage,
  children,
}: {
  number?: string | null
  defaultMessage: string
  children: React.ReactNode
}) {
  const [override, setOverride] = useState<string | null>(null)
  return (
    <WhatsAppContext.Provider
      value={{ number: (number ?? '').replace(/\D/g, ''), message: override ?? defaultMessage, setMessage: setOverride }}
    >
      {children}
    </WhatsAppContext.Provider>
  )
}

export function WhatsAppMessage({ message }: { message: string }) {
  const ctx = useContext(WhatsAppContext)
  useEffect(() => {
    ctx?.setMessage(message)
    return () => ctx?.setMessage(null)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [message])
  return null
}

export function WhatsAppFloat({ label, title, subtitle }: { label: string; title: string; subtitle: string }) {
  const ctx = useContext(WhatsAppContext)
  if (!ctx?.number) return null
  const url = `https://wa.me/${ctx.number}?text=${encodeURIComponent(ctx.message)}`
  // Píldora blanca con el ícono de WhatsApp en verde: reconocible sin pelear con la paleta de cada
  // propuesta. En móvil queda solo el círculo; la forma sigue el radio de la propuesta (rounded-dot).
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="whatsapp-float group fixed right-4 bottom-4 z-40 sm:right-6 sm:bottom-6"
      data-track="whatsapp-float"
    >
      <span className="flex items-center gap-3 rounded-dot bg-white p-1.5 text-ink shadow-[0_18px_40px_-16px_rgba(3,8,35,0.55)] ring-1 ring-black/5 transition duration-300 group-hover:-translate-y-0.5 group-hover:shadow-[0_22px_44px_-16px_rgba(3,8,35,0.6)] md:pr-5">
        <span className="grid size-11 place-items-center rounded-dot bg-whatsapp text-white">
          <Icon name="whatsapp" className="size-6" />
        </span>
        <span className="hidden leading-tight md:block">
          <span className="block text-sm font-semibold">{title}</span>
          <span className="mt-0.5 flex items-center gap-1.5 text-xs text-muted">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-whatsapp opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex size-2 rounded-full bg-whatsapp" />
            </span>
            {subtitle}
          </span>
        </span>
      </span>
    </a>
  )
}
