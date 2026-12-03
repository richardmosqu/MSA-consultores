import { draftMode } from 'next/headers'
import { redirect } from 'next/navigation'

// Sale del modo borrador (botón "Salir de la vista previa") y vuelve a la misma página publicada.
export async function POST(request: Request) {
  const form = await request.formData()
  const raw = String(form.get('path') || '/es')
  const path = raw.startsWith('/') && !raw.startsWith('//') ? raw : '/es'
  ;(await draftMode()).disable()
  redirect(path)
}
