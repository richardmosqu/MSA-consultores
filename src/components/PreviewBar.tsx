'use client'

import { RefreshRouteOnSave } from '@payloadcms/live-preview-react'
import { usePathname, useRouter } from 'next/navigation'

/**
 * Solo en modo borrador: aviso de "Vista previa" con botón para salir, y recarga automática de la
 * página cada vez que se guarda en el panel (también dentro de la vista previa en vivo).
 */
export function PreviewBar({ serverURL, label, exit }: { serverURL: string; label: string; exit: string }) {
  const router = useRouter()
  const pathname = usePathname()
  return (
    <>
      <RefreshRouteOnSave refresh={() => router.refresh()} serverURL={serverURL} />
      <form
        action="/next/exit-preview"
        method="post"
        className="fixed bottom-24 left-1/2 z-[80] flex -translate-x-1/2 items-center gap-3 rounded-dot bg-[#f59e0b] py-1.5 pr-1.5 pl-4 text-xs font-semibold text-ink shadow-lg"
      >
        <input type="hidden" name="path" value={pathname} />
        <span>{label}</span>
        <button type="submit" className="rounded-dot bg-ink px-3 py-1.5 text-white hover:bg-ink-2">
          {exit}
        </button>
      </form>
    </>
  )
}
