'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useTransition } from 'react'
import { DESIGN_COOKIE, designs, type DesignId } from '@/lib/designs'

function rememberDesign(id: DesignId) {
  document.cookie = `${DESIGN_COOKIE}=${id}; path=/; max-age=31536000; samesite=lax`
}

// Selector de propuesta para la presentación con MSA. Guarda la elección en una cookie y vuelve a
// pedir la página al servidor, que la arma con los bloques de esa propuesta.
export function DesignSwitcher({ locale, current }: { locale: string; current: DesignId }) {
  const router = useRouter()
  const [pending, startTransition] = useTransition()

  const choose = (id: DesignId) => {
    rememberDesign(id)
    startTransition(() => router.refresh())
  }

  return (
    <div
      className={`design-switcher fixed bottom-4 left-1/2 z-[70] flex -translate-x-1/2 items-center gap-1 rounded-full bg-[#030823] p-1.5 font-sans text-xs text-white shadow-[0_20px_50px_-15px_rgba(3,8,35,0.7)] transition sm:left-6 sm:translate-x-0 ${
        pending ? 'opacity-70' : ''
      }`}
    >
      <Link href={`/${locale}/propuestas`} className="hidden px-3 font-semibold text-white/60 hover:text-white sm:block">
        Propuestas
      </Link>
      {designs.map((d) => (
        <button
          key={d.id}
          type="button"
          onClick={() => choose(d.id)}
          aria-pressed={current === d.id}
          title={`${d.letter} · ${d.name}`}
          className={`rounded-full px-3 py-2 font-semibold transition ${current === d.id ? 'bg-white text-[#030823]' : 'hover:bg-white/10'}`}
        >
          {d.letter}
          <span className="hidden md:inline"> · {d.name}</span>
        </button>
      ))}
    </div>
  )
}
