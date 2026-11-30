import 'server-only'
import type { DesignId } from '@/lib/designs'
import type { DesignModule } from './types'

// Cada propuesta se carga por separado: si una falla, el sitio sigue en pie con los componentes
// generales (y el error queda en el log del servidor).
const loaders: Record<DesignId, () => Promise<{ design: DesignModule }>> = {
  impacto: () => import('./impacto'),
  cercana: () => import('./cercana'),
  confianza: () => import('./confianza'),
  dinamica: () => import('./dinamica'),
}

export async function loadDesign(id: DesignId): Promise<DesignModule> {
  try {
    return (await loaders[id]()).design ?? {}
  } catch (error) {
    console.error(`[designs] No se pudo cargar la propuesta "${id}". Se usan los componentes generales.`, error)
    return {}
  }
}
