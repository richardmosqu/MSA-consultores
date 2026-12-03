import Image from 'next/image'
import type { Media as MediaDoc } from '@/payload-types'
import { demoPhoto, type DemoPhotoKey } from '@/lib/demo-photos'
import { MediaImage, hasMedia } from './Media'

/**
 * Foto del panel si existe; si no, la foto de ejemplo indicada en `demo` (ver src/lib/demo-photos.ts).
 * Por defecto llena su contenedor (que debe ser `relative` y tener alto).
 */
export function Photo({
  media,
  demo,
  alt,
  size = 'card',
  className = '',
  sizes = '100vw',
  priority = false,
  fill = true,
}: {
  media?: number | MediaDoc | null
  demo?: DemoPhotoKey | null
  alt?: string
  size?: 'thumb' | 'card' | 'portrait' | 'wide'
  className?: string
  sizes?: string
  priority?: boolean
  fill?: boolean
}) {
  if (hasMedia(media)) {
    return <MediaImage media={media} size={size} alt={alt} className={className} sizes={sizes} priority={priority} fill={fill} />
  }
  const photo = demoPhoto(demo)
  if (!photo) return null
  const common = {
    src: photo.src,
    sizes,
    // Next 16: "priority" quedó obsoleto; "preload" pide la foto desde el <head> (portadas, LCP).
    preload: priority,
    placeholder: 'blur' as const,
    blurDataURL: photo.blur,
  }
  return fill ? (
    <Image {...common} alt={alt ?? photo.alt} fill className={`object-cover ${className}`} />
  ) : (
    <Image {...common} alt={alt ?? photo.alt} width={photo.width} height={photo.height} className={className} />
  )
}

/** ¿Hay algo que pintar (foto del panel o de ejemplo)? */
export const hasPhoto = (media?: number | MediaDoc | null, demo?: DemoPhotoKey | null) =>
  hasMedia(media) || !!demoPhoto(demo)
