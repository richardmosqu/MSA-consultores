// Atributos para animar un elemento al entrar en pantalla (ver MotionObserver y src/styles/motion.css).
//   <div {...reveal()} />                 → sube y aparece
//   <li {...reveal('zoom', i)} />          → escalonado: cada índice suma `step` ms de retraso
// Variantes: up (por defecto), down, fade, left, right, zoom, blur, mask (cortina de abajo hacia arriba),
// mask-left (cortina de izquierda a derecha), tilt.

export type RevealKind = 'up' | 'down' | 'fade' | 'left' | 'right' | 'zoom' | 'blur' | 'mask' | 'mask-left' | 'tilt'

export function reveal(kind: RevealKind = 'up', index = 0, step = 90, base = 0) {
  const delay = base + index * step
  return {
    'data-reveal': kind,
    style: delay ? ({ '--reveal-delay': `${delay}ms` } as React.CSSProperties) : undefined,
  }
}
