// Contenido de la herramienta "¿Qué necesita tu empresa?" de las propuestas C y D.
// Textos de propuesta: MSA los valida (y, si eligen C o D, pasan al panel).

export type Need = {
  id: string
  label: string
  title: string
  text: string
  /** slugs de servicios recomendados */
  services: string[]
  /** departamento con el que se agenda (nombre en Ajustes del sitio) */
  department: string
}

export const needs: Need[] = [
  {
    id: 'crear',
    label: 'Estoy creando mi empresa',
    title: 'Arranca en regla desde el primer día.',
    text: 'Constitución de la sociedad, registro ante la DGI y la CSS, y una contabilidad ordenada desde el inicio para crecer sin sorpresas.',
    services: ['legal-corporativo', 'fiscal-y-tributario', 'finanzas-y-consultoria-estrategica'],
    department: 'Legal Corporativo',
  },
  {
    id: 'dgi',
    label: 'Quiero estar al día con la DGI',
    title: 'Cumple a tiempo y trabaja tranquilo.',
    text: 'Declaraciones, ITBMS, Informe 03 y planilla SIPE presentados en fecha, con una estrategia fiscal que reduce riesgos y multas.',
    services: ['fiscal-y-tributario', 'compliance', 'auditoria'],
    department: 'Fiscal y Tributario',
  },
  {
    id: 'crecer',
    label: 'Mi empresa está creciendo',
    title: 'Crece con estructura y números claros.',
    text: 'Proyecciones financieras, control interno y auditoría para tomar decisiones con información confiable.',
    services: ['finanzas-y-consultoria-estrategica', 'auditoria', 'activos-productivos'],
    department: 'Finanzas y Auditoría',
  },
  {
    id: 'equipo',
    label: 'Necesito ordenar mi equipo',
    title: 'Tu talento, en orden y en cumplimiento.',
    text: 'Reclutamiento, gestión laboral y cultura organizacional alineados con el Código de Trabajo y la CSS.',
    services: ['recursos-humanos', 'compliance', 'legal-corporativo'],
    department: 'Recursos Humanos',
  },
]
