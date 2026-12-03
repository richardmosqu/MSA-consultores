'use client'

import { useEffect, useRef } from 'react'

/**
 * Cifra que cuenta desde 0 al entrar en pantalla. Acepta textos como "18+", "B/. 36,000", "98%" o "7":
 * anima la parte numérica y conserva prefijo y sufijo. Si no hay número ("BR · EU"), lo muestra tal cual.
 * En el servidor se pinta el valor final (bueno para SEO y sin JavaScript); la animación escribe
 * directamente en el DOM para no re-renderizar en cada cuadro.
 */
export function CountUp({ value, duration = 1600, className }: { value: string; duration?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = ref.current
    const match = value.match(/^(\D*?)(\d[\d.,]*)(.*)$/)
    if (!el || !match) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const [, prefix, raw, suffix] = match
    const sep = raw.includes(',') ? ',' : raw.includes('.') && raw.split('.').pop()!.length === 3 ? '.' : ''
    const target = Number(sep ? raw.split(sep).join('') : raw)
    if (!Number.isFinite(target)) return
    const fmt = (n: number) => {
      const s = String(Math.round(n))
      return sep ? s.replace(/\B(?=(\d{3})+(?!\d))/g, sep) : s
    }
    const write = (n: number) => {
      el.textContent = `${prefix}${fmt(n)}${suffix}`
    }

    let raf = 0
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        io.disconnect()
        const start = performance.now()
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / duration)
          write(target * (1 - Math.pow(1 - t, 3)))
          if (t < 1) raf = requestAnimationFrame(tick)
        }
        raf = requestAnimationFrame(tick)
      },
      { threshold: 0.4 },
    )
    // Empieza en 0 solo si todavía no está a la vista (evita un parpadeo en la portada).
    if (el.getBoundingClientRect().top > window.innerHeight) write(0)
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
      el.textContent = value
    }
  }, [value, duration])

  return (
    <span className={className}>
      <span className="sr-only">{value}</span>
      <span ref={ref} aria-hidden>
        {value}
      </span>
    </span>
  )
}
