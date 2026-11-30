// Las cuatro propuestas de diseño que se presentan a MSA. Comparten contenido, navegación y panel.
// A y B cambian la capa visual (tokens y CSS); C y D además tienen bloques propios (src/designs/*).

export const designs = [
  {
    id: 'impacto',
    letter: 'A',
    name: 'Impacto',
    summary: 'Fiel a su Instagram: azul intenso, titulares en mayúsculas gruesas y cortes diagonales.',
    ideal: 'quieren que el sitio sea una extensión directa de sus redes.',
  },
  {
    id: 'cercana',
    letter: 'B',
    name: 'Cercana',
    summary: 'Luminosa y moderna: paneles redondeados, mucho aire y la foto como protagonista.',
    ideal: 'buscan una imagen joven y actual sin perder seriedad.',
  },
  {
    id: 'confianza',
    letter: 'C',
    name: 'Confianza',
    summary:
      'Firma de asesoría financiera: portada con panel de cumplimiento, cifras y clientes, soluciones por etapa y actualidad fiscal.',
    ideal: 'quieren transmitir solidez y control, con herramientas que guían al cliente.',
  },
  {
    id: 'dinamica',
    letter: 'D',
    name: 'Dinámica',
    summary:
      'Estilo fintech sobrio: degradado azul noche a azul rey, titulares condensados, acento azul hielo, retícula tipo "bento" con cifras y un buscador de servicios.',
    ideal: 'quieren verse como una firma moderna, ágil y tecnológica.',
  },
] as const

export type DesignId = (typeof designs)[number]['id']

export const isDesign = (v: string | null | undefined): v is DesignId => designs.some((d) => d.id === v)

/** Alias cortos para los enlaces: ?diseno=a|b|c|d */
export const resolveDesignParam = (v: string | null | undefined): DesignId | 'reset' | null => {
  if (!v) return null
  const lower = v.toLowerCase()
  if (lower === 'reset') return 'reset'
  const byLetter = designs.find((d) => d.letter.toLowerCase() === lower)
  if (byLetter) return byLetter.id
  return isDesign(lower) ? lower : null
}

export const DESIGN_COOKIE = 'msa-design'

export const defaultDesign: DesignId = isDesign(process.env.NEXT_PUBLIC_DESIGN) ? process.env.NEXT_PUBLIC_DESIGN : 'cercana'

/** Modo demo (NEXT_PUBLIC_DEMO=1): el selector de propuestas siempre visible. */
export const demoMode = process.env.NEXT_PUBLIC_DEMO === '1'
