'use client'

import { useEffect } from 'react'

/**
 * Animaciones al hacer scroll. Cualquier elemento con `data-reveal` aparece cuando su borde superior
 * entra en pantalla (el estilo de cada variante está en src/styles/motion.css). Sin JavaScript todo queda
 * visible: el contenido solo se oculta cuando este componente marca <html class="js-motion">.
 * - Se dispara por posición, no por porcentaje visible: un bloque muy alto (p. ej. en móvil) no se queda
 *   en blanco esperando a que se vea una fracción suya.
 * - Al hacer scroll rápido, lo que ya quedó arriba se muestra de inmediato.
 * - Un MutationObserver recoge lo que se pinta después (navegación, cambio de propuesta, carruseles).
 */
export function MotionObserver() {
  useEffect(() => {
    const root = document.documentElement
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce || !('IntersectionObserver' in window)) return

    // Elementos a mostrar cuando su objetivo entra en pantalla. Las cortinas ("mask…") nacen recortadas
    // por completo y el navegador las considera sin área visible: se observa su contenedor.
    const pending = new Map<Element, HTMLElement[]>()
    const watched = new WeakSet<HTMLElement>()

    const show = (target: Element) => {
      for (const el of pending.get(target) ?? []) el.setAttribute('data-shown', '')
      pending.delete(target)
      io.unobserve(target)
    }

    // threshold 0: basta con que asome (menos un margen inferior) — sirve también en carruseles horizontales.
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) show(e.target)
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0 },
    )

    // Respaldo por posición vertical: todo lo que ya pasó el 92 % de la pantalla se muestra.
    const flush = () => {
      const limit = window.innerHeight * 0.92
      for (const target of [...pending.keys()]) {
        if (target.getBoundingClientRect().top < limit) show(target)
      }
    }
    let ticking = false
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        ticking = false
        flush()
      })
    }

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
    flush()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })

    const mo = new MutationObserver((records) => {
      for (const r of records) {
        r.addedNodes.forEach((n) => {
          if (!(n instanceof HTMLElement)) return
          if (n.matches('[data-reveal]:not([data-shown])')) watch(n)
          scan(n)
        })
      }
      onScroll()
    })
    mo.observe(document.body, { childList: true, subtree: true })

    return () => {
      io.disconnect()
      mo.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      pending.clear()
    }
  }, [])

  return null
}
