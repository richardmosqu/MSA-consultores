'use client'

import Link from 'next/link'
import { useSyncExternalStore } from 'react'
import { defaultDesign, demoMode, designs } from '@/lib/designs'

// Selector de propuesta para la presentación con MSA. Aparece:
//  · siempre, si el sitio corre en modo demo (NEXT_PUBLIC_DEMO=1), o
//  · al abrir cualquier página con ?diseno=impacto|cercana|editorial|institucional (o a, b, c, d).
// ?diseno=reset vuelve a la propuesta por defecto y oculta el selector.

const KEY = 'msa-design'
const ids = designs.map((d) => d.id)
const aliases = Object.fromEntries(designs.map((d) => [d.letter.toLowerCase(), d.id]))
const listeners = new Set<() => void>()

/** Corre antes de pintar la página: aplica la propuesta del enlace o la guardada. */
export const designScript = `(function(){try{var k='${KEY}',ids=${JSON.stringify(ids)},al=${JSON.stringify(aliases)};var p=new URLSearchParams(location.search).get('diseno');if(p){p=al[p.toLowerCase()]||p.toLowerCase();if(ids.indexOf(p)>-1)localStorage.setItem(k,p);else if(p==='reset')localStorage.removeItem(k)}var d=localStorage.getItem(k);if(d&&ids.indexOf(d)>-1)document.documentElement.setAttribute('data-design',d)}catch(e){}})()`

function subscribe(cb: () => void) {
  listeners.add(cb)
  return () => listeners.delete(cb)
}
function getSnapshot() {
  try {
    return localStorage.getItem(KEY)
  } catch {
    return null
  }
}

function choose(id: string) {
  try {
    localStorage.setItem(KEY, id)
  } catch {}
  document.documentElement.setAttribute('data-design', id)
  listeners.forEach((l) => l())
}

export function DesignSwitcher({ locale }: { locale: string }) {
  const stored = useSyncExternalStore(subscribe, getSnapshot, () => null)
  if (!stored && !demoMode) return null
  const current = stored ?? defaultDesign
  return (
    <div className="design-switcher fixed bottom-4 left-1/2 z-[70] flex -translate-x-1/2 items-center gap-1 rounded-dot bg-ink p-1.5 text-xs text-white shadow-[0_20px_50px_-15px_rgba(3,8,35,0.7)] sm:left-6 sm:translate-x-0">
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
          className={`rounded-dot px-3 py-2 font-semibold transition ${current === d.id ? 'bg-white text-ink' : 'hover:bg-white/10'}`}
        >
          {d.letter}
          <span className="hidden md:inline"> · {d.name}</span>
        </button>
      ))}
    </div>
  )
}
