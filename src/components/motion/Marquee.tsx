/**
 * Cinta que se desplaza sola (CSS puro). El contenido se duplica para que el bucle sea continuo;
 * la copia queda oculta para lectores de pantalla. Se pausa al pasar el mouse y con movimiento reducido.
 */
export function Marquee({
  children,
  speed = 40,
  reverse = false,
  className = '',
  gap = '3rem',
}: {
  children: React.ReactNode
  /** Segundos por vuelta completa */
  speed?: number
  reverse?: boolean
  className?: string
  gap?: string
}) {
  const style = { '--marquee-duration': `${speed}s`, '--marquee-gap': gap } as React.CSSProperties
  return (
    <div className={`marquee ${reverse ? 'marquee-reverse' : ''} ${className}`} style={style}>
      <div className="marquee-track">
        <div className="marquee-group">{children}</div>
        <div className="marquee-group" aria-hidden>
          {children}
        </div>
      </div>
    </div>
  )
}
