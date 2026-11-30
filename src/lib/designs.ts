// Las cuatro propuestas de diseño que se presentan a MSA. Comparten contenido, navegación y panel;
// cada una cambia solo la capa visual (tokens y reglas en globals.css bajo [data-design=…]).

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
    id: 'editorial',
    letter: 'C',
    name: 'Editorial',
    summary: 'Clásica y premium: titulares con serifa como su logotipo, líneas finas y fondo papel.',
    ideal: 'quieren transmitir trayectoria, solidez y exclusividad.',
  },
  {
    id: 'institucional',
    letter: 'D',
    name: 'Institucional',
    summary: 'Corporativa y estructurada, al estilo de las grandes firmas: portada dividida, retícula clara y tipografía técnica.',
    ideal: 'quieren la imagen de una firma grande, confiable y organizada.',
  },
] as const

export type DesignId = (typeof designs)[number]['id']

export const defaultDesign: DesignId = (designs.find((d) => d.id === process.env.NEXT_PUBLIC_DESIGN)?.id ??
  'cercana') as DesignId

/** Modo demo (NEXT_PUBLIC_DEMO=1): el selector de propuestas siempre visible. */
export const demoMode = process.env.NEXT_PUBLIC_DEMO === '1'
