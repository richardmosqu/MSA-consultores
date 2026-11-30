// Fotos de ejemplo para las propuestas (Unsplash, licencia libre). Se usan solo cuando el contenido
// no tiene foto propia en el panel: en cuanto MSA sube la suya, la de ejemplo deja de mostrarse.
// Para apagarlas del todo: NEXT_PUBLIC_DEMO_PHOTOS=0.
import { demoPhotos, type DemoPhotoKey } from './demo-photos.data'

export { demoPhotos, type DemoPhotoKey }
export type DemoPhoto = (typeof demoPhotos)[DemoPhotoKey]

export const showDemoPhotos = process.env.NEXT_PUBLIC_DEMO_PHOTOS !== '0'

export function demoPhoto(key?: DemoPhotoKey | null): DemoPhoto | null {
  if (!key || !showDemoPhotos) return null
  return demoPhotos[key] ?? null
}

/** Foto por área de servicio (slug). */
export const servicePhoto: Record<string, DemoPhotoKey> = {
  'fiscal-y-tributario': 'tax-forms',
  auditoria: 'charts-paper',
  'recursos-humanos': 'meeting-table',
  'legal-corporativo': 'signing',
  compliance: 'checklist',
  'activos-productivos': 'warehouse',
  'finanzas-y-consultoria-estrategica': 'analytics-laptop',
}

/** Retrato de ejemplo por persona del equipo (nombre). */
export const personPhoto: Record<string, DemoPhotoKey> = {
  'Roberto Villarreal': 'person-roberto',
  'Militza Carrera': 'person-militza',
  'Astrid Rivera': 'person-astrid',
  'Isabella Cedeño': 'person-isabella',
  'Génesis Díaz': 'person-genesis',
}

/** Portada de ejemplo por publicación del blog (slug). */
export const postPhoto: Record<string, DemoPhotoKey> = {
  'factura-electronica-36000': 'laptop-pen',
  'informe-03-y-planilla-sipe': 'tax-forms-2',
  'trabajo-en-dias-feriados': 'calendar',
  'decimo-tercer-mes': 'savings-plant',
  'calendario-fiscal-fin-de-ano': 'planner',
  'oficial-de-cumplimiento': 'checklist',
  'kickoff-semestral': 'kickoff-room',
  'capacitacion-compliance': 'team-workshop',
  'integracion-fin-de-ano': 'team-dinner',
}

/** Foto principal por página (slug del builder o ruta fija). */
export const pagePhoto: Record<string, DemoPhotoKey> = {
  inicio: 'hero-team',
  nosotros: 'office-view',
  'casos-de-exito': 'handshake',
  'cultura-msa': 'team-friends',
  servicios: 'meeting-laptops',
  equipo: 'kickoff-room',
  blog: 'laptop-pen',
  contacto: 'office-corridor',
  privacidad: 'checklist',
}

/** Grupos de fotos para galerías, collages y fondos. */
export const photoSets = {
  culture: ['team-dinner', 'seminar', 'team-friends', 'team-workshop', 'kickoff-room', 'team-event', 'team-lounge', 'conference'],
  office: ['office-open', 'office-view', 'office-corridor', 'hero-boardroom', 'building-glass'],
  work: ['consult-laptop', 'consult-women', 'workshop', 'whiteboard', 'meeting-laptops', 'meeting-table'],
  city: ['city-towers', 'city-night', 'city-fog', 'building-glass'],
  advisors: ['person-advisor', 'person-advisor-2', 'person-advisor-3'],
} satisfies Record<string, DemoPhotoKey[]>

/** Sectores que acompaña MSA (ver bloque "features" de sectores) → foto. */
export const industryPhoto: Record<string, DemoPhotoKey> = {
  comercio: 'port',
  construccion: 'construction',
  logistica: 'cargo-ship',
  inmobiliario: 'cranes',
  servicios: 'office-open',
  agro: 'warehouse',
}

export const photoForService = (slug?: string | null) => (slug ? servicePhoto[slug] : undefined)
export const photoForPerson = (name?: string | null) => (name ? personPhoto[name] : undefined)
export const photoForPost = (slug?: string | null, i = 0): DemoPhotoKey =>
  (slug && postPhoto[slug]) || photoSets.work[i % photoSets.work.length]
