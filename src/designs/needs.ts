// Contenido de la herramienta "¿Qué necesita tu empresa?" (propuesta C; la D tiene su versión en copy.ts).
// Textos de propuesta: MSA los valida (y, si eligen C, pasan al panel).
import type { Locale } from '@/i18n/config'

export type Need = {
  id: string
  label: string
  title: string
  text: string
  /** slugs de servicios recomendados */
  services: string[]
  /** departamento con el que se agenda: se toma de Ajustes del sitio por su ícono (el nombre se traduce) */
  departmentIcon: string
  /** nombre del departamento (se reemplaza por el de Ajustes del sitio en el idioma de la página) */
  department: string
}

type Text = Pick<Need, 'label' | 'title' | 'text' | 'department'>

const base = [
  { id: 'crear', services: ['legal-corporativo', 'fiscal-y-tributario', 'finanzas-y-consultoria-estrategica'], departmentIcon: 'legal' },
  { id: 'dgi', services: ['fiscal-y-tributario', 'compliance', 'auditoria'], departmentIcon: 'tax' },
  { id: 'crecer', services: ['finanzas-y-consultoria-estrategica', 'auditoria', 'activos-productivos'], departmentIcon: 'finance' },
  { id: 'equipo', services: ['recursos-humanos', 'compliance', 'legal-corporativo'], departmentIcon: 'talent' },
]

const texts: Record<Locale, Text[]> = {
  es: [
    {
      label: 'Estoy creando mi empresa',
      title: 'Arranca en regla desde el primer día.',
      text: 'Constitución de la sociedad, registro ante la DGI y la CSS, y una contabilidad ordenada desde el inicio para crecer sin sorpresas.',
      department: 'Legal Corporativo',
    },
    {
      label: 'Quiero estar al día con la DGI',
      title: 'Cumple a tiempo y trabaja tranquilo.',
      text: 'Declaraciones, ITBMS, Informe 03 y planilla SIPE presentados en fecha, con una estrategia fiscal que reduce riesgos y multas.',
      department: 'Fiscal y Tributario',
    },
    {
      label: 'Mi empresa está creciendo',
      title: 'Crece con estructura y números claros.',
      text: 'Proyecciones financieras, control interno y auditoría para tomar decisiones con información confiable.',
      department: 'Finanzas y Auditoría',
    },
    {
      label: 'Necesito ordenar mi equipo',
      title: 'Tu talento, en orden y en cumplimiento.',
      text: 'Reclutamiento, gestión laboral y cultura organizacional alineados con el Código de Trabajo y la CSS.',
      department: 'Recursos Humanos',
    },
  ],
  en: [
    {
      label: "I'm starting my company",
      title: 'Start out compliant from day one.',
      text: 'Incorporation, registration with the DGI and the CSS, and orderly bookkeeping from the start so you can grow without surprises.',
      department: 'Corporate Law',
    },
    {
      label: 'I want to stay current with the DGI',
      title: 'File on time and work with peace of mind.',
      text: 'Tax returns, ITBMS, Informe 03 and SIPE payroll filed on time, with a tax strategy that reduces risks and penalties.',
      department: 'Tax Advisory',
    },
    {
      label: 'My company is growing',
      title: 'Grow with structure and clear numbers.',
      text: 'Financial projections, internal control and audit to make decisions with reliable information.',
      department: 'Finance & Audit',
    },
    {
      label: 'I need to organize my team',
      title: 'Your talent, organized and compliant.',
      text: 'Recruitment, labor management and organizational culture aligned with the Labor Code and the CSS.',
      department: 'Human Resources',
    },
  ],
  pt: [
    {
      label: 'Estou abrindo minha empresa',
      title: 'Comece em dia desde o primeiro dia.',
      text: 'Constituição da sociedade, registro na DGI e na CSS e uma contabilidade organizada desde o início para crescer sem surpresas.',
      department: 'Jurídico Corporativo',
    },
    {
      label: 'Quero estar em dia com a DGI',
      title: 'Cumpra os prazos e trabalhe tranquilo.',
      text: 'Declarações, ITBMS, Informe 03 e folha de pagamento SIPE entregues no prazo, com uma estratégia fiscal que reduz riscos e multas.',
      department: 'Fiscal e Tributário',
    },
    {
      label: 'Minha empresa está crescendo',
      title: 'Cresça com estrutura e números claros.',
      text: 'Projeções financeiras, controle interno e auditoria para decidir com informações confiáveis.',
      department: 'Finanças e Auditoria',
    },
    {
      label: 'Preciso organizar minha equipe',
      title: 'Seus talentos, organizados e em conformidade.',
      text: 'Recrutamento, gestão trabalhista e cultura organizacional alinhados ao Código do Trabalho e à CSS.',
      department: 'Recursos Humanos',
    },
  ],
  it: [
    {
      label: 'Sto avviando la mia impresa',
      title: 'Parti in regola dal primo giorno.',
      text: "Costituzione della società, registrazione presso la DGI e la CSS e una contabilità ordinata fin dall'inizio per crescere senza sorprese.",
      department: 'Legale societario',
    },
    {
      label: 'Voglio essere in regola con la DGI',
      title: 'Rispetta le scadenze e lavora sereno.',
      text: 'Dichiarazioni, ITBMS, Informe 03 e libro paga SIPE presentati nei tempi, con una strategia fiscale che riduce rischi e sanzioni.',
      department: 'Fiscale e tributario',
    },
    {
      label: 'La mia impresa sta crescendo',
      title: 'Cresci con struttura e numeri chiari.',
      text: 'Proiezioni finanziarie, controllo interno e revisione per decidere con informazioni affidabili.',
      department: 'Finanza e revisione',
    },
    {
      label: 'Devo organizzare il mio team',
      title: 'I tuoi talenti, in ordine e in regola.',
      text: 'Selezione del personale, gestione del lavoro e cultura organizzativa in linea con il Codice del Lavoro e la CSS.',
      department: 'Risorse umane',
    },
  ],
}

/**
 * Necesidades en el idioma de la página. Si se pasan los departamentos de Ajustes del sitio, el nombre
 * del departamento sale de ahí (por ícono), así coincide con la agenda y con lo que MSA edite en el panel.
 */
export function getNeeds(locale: string, departments?: { name: string; icon?: string | null }[] | null): Need[] {
  const list = texts[locale as Locale] ?? texts.es
  return base.map((b, i) => ({
    ...b,
    ...list[i],
    department: departments?.find((d) => d.icon === b.departmentIcon)?.name ?? list[i].department,
  }))
}

/** Versión en español (compatibilidad). */
export const needs: Need[] = getNeeds('es')
