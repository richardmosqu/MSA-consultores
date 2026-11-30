// Recursos gráficos de la propuesta A · Impacto (cortes diagonales azules y trama de puntos,
// como en las piezas de Instagram de MSA). Ocultos en las demás propuestas vía CSS.
export function ImpactoDecor() {
  return (
    <div aria-hidden className="decor-impacto pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div
        className="absolute -top-24 right-[-10%] h-[70%] w-[55%] bg-gradient-to-bl from-[#1f5bff]/70 via-[#11248f]/40 to-transparent"
        style={{ clipPath: 'polygon(35% 0, 100% 0, 100% 100%, 0 100%)' }}
      />
      <div className="absolute top-0 right-[18%] h-[120%] w-[3px] origin-top rotate-[28deg] bg-gradient-to-b from-[#1aa3ff]/0 via-[#1aa3ff]/70 to-[#1aa3ff]/0" />
      <div
        className="absolute bottom-[-30%] left-[-15%] h-[70%] w-[60%] bg-gradient-to-tr from-[#030823]/80 to-transparent"
        style={{ clipPath: 'polygon(0 30%, 100% 100%, 0 100%)' }}
      />
      <div
        className="absolute right-0 bottom-0 h-[38%] w-[30%] bg-gradient-to-tl from-[#1f5bff]/50 to-transparent"
        style={{ clipPath: 'polygon(100% 0, 100% 100%, 0 100%)' }}
      />
      <div
        className="absolute top-20 left-0 h-56 w-56 text-[#1aa3ff]/50 [mask-image:radial-gradient(circle_at_top_left,black,transparent_70%)]"
        style={{ backgroundImage: 'radial-gradient(currentColor 1.2px, transparent 1.4px)', backgroundSize: '14px 14px' }}
      />
    </div>
  )
}
