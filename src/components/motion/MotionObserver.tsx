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

    // Qué elementos se muestran cuando un objetivo entra en pantalla. Las cortinas ("mask…") nacen
    // recortadas por completo y el navegador las considera sin área visible: se observa su contenedor.
    const pending = new Map<Element, HTMLElement[]>()
    const watched = new WeakSet<HTMLElement>()

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue
          for (const el of pending.get(e.target) ?? []) el.setAttribute('data-shown', '')
          pending.delete(e.target)
          io.unobserve(e.target)
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
    )

    const watch = (el: HTMLElement) => {
      if (watched.has(el) || el.hasAttribute('data-shown')) return
      watched.add(el)
      const masked = el.getAttribute('data-reveal')?.startsWith('mask')
      const target = masked && el.parentElement ? el.parentElement : el
      const list = pending.get(target)
      if (list) list.push(el)
      else {
        pending.set(target, [el])
        io.observe(target)
      }
    }

    const scan = (scope: ParentNode) => {
      scope.querySelectorAll<HTMLElement>('[data-reveal]:not([data-shown])').forEach(watch)
    }

    root.classList.add('js-motion')
    scan(document)

    const mo = new MutationObserver((records) => {
      for (const r of records) {
        r.addedNodes.forEach((n) => {
          if (!(n instanceof HTMLElement)) return
          if (n.matches('[data-reveal]:not([data-shown])')) watch(n)
          scan(n)
        })
      }
    })
    mo.observe(document.body, { childList: true, subtree: true })

    return () => {
      io.disconnect()
      mo.disconnect()
      pending.clear()
    }
  }, [])

  return null
}
