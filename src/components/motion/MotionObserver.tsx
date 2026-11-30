'use client'

import { useEffect } from 'react'

/**
 * Animaciones al hacer scroll. Cualquier elemento con `data-reveal` aparece cuando entra en pantalla
 * (el estilo de cada variante está en src/styles/motion.css). Sin JavaScript todo queda visible:
 * el contenido solo se oculta cuando este componente marca <html class="js-motion">.
 * Un MutationObserver recoge lo que se pinta después (navegación, cambio de propuesta, carruseles).
 */
export function MotionObserver() {
  useEffect(() => {
    const root = document.documentElement
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce || !('IntersectionObserver' in window)) return

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue
          const el = e.target as HTMLElement
          el.setAttribute('data-shown', '')
          io.unobserve(el)
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
    )

    const scan = (scope: ParentNode) => {
      scope.querySelectorAll<HTMLElement>('[data-reveal]:not([data-shown])').forEach((el) => io.observe(el))
    }

    root.classList.add('js-motion')
    scan(document)

    const mo = new MutationObserver((records) => {
      for (const r of records) {
        r.addedNodes.forEach((n) => {
          if (!(n instanceof HTMLElement)) return
          if (n.matches('[data-reveal]:not([data-shown])')) io.observe(n)
          scan(n)
        })
      }
    })
    mo.observe(document.body, { childList: true, subtree: true })

    return () => {
      io.disconnect()
      mo.disconnect()
    }
  }, [])

  return null
}
