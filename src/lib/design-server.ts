import 'server-only'
import { cookies } from 'next/headers'
import { DESIGN_COOKIE, defaultDesign, isDesign, type DesignId } from './designs'

/** Propuesta activa para esta visita: la cookie que deja el selector o la de por defecto. */
export async function getDesign(): Promise<{ design: DesignId; chosen: boolean }> {
  const value = (await cookies()).get(DESIGN_COOKIE)?.value
  return isDesign(value) ? { design: value, chosen: true } : { design: defaultDesign, chosen: false }
}
