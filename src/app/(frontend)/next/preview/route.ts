import { draftMode } from 'next/headers'
import { redirect } from 'next/navigation'
import { getPayloadClient } from '@/lib/payload'

// Activa el modo borrador (se ven los cambios sin publicar) y lleva a la página pedida.
// Solo para quien tiene sesión iniciada en el panel; los visitantes siguen viendo lo publicado.
export async function GET(request: Request) {
  const url = new URL(request.url)
  const path = url.searchParams.get('path') || '/es'
  // Solo rutas internas del sitio (evita redirecciones a otros dominios).
  if (!path.startsWith('/') || path.startsWith('//') || path.startsWith('/admin') || path.startsWith('/api')) {
    return new Response('Ruta no válida', { status: 400 })
  }

  const payload = await getPayloadClient()
  const { user } = await payload.auth({ headers: request.headers })
  if (!user) {
    return new Response('Inicia sesión en el panel para ver la vista previa.', { status: 403 })
  }

  ;(await draftMode()).enable()
  redirect(path)
}
