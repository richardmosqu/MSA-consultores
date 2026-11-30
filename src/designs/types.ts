// Contrato de cada propuesta de diseño (src/designs/<id>/index.ts exporta `design`).
// Todo es opcional: lo que una propuesta no define se pinta con los componentes generales
// (src/components/blocks y las páginas de src/app), que heredan sus tokens y su CSS.
import type { ReactNode } from 'react'
import type { Page, Post, Service, Team, TeamGroup } from '@/payload-types'
import type { Site } from '@/lib/site'
import type { Crumb } from '@/components/Breadcrumbs'

export type { Crumb }
export type Block = NonNullable<Page['layout']>[number]
export type BlockType = Block['blockType']
export type Of<T extends BlockType> = Extract<Block, { blockType: T }>

type R = ReactNode | Promise<ReactNode>

export type OverrideProps<T extends BlockType> = {
  block: Of<T>
  site: Site
  /** Primer bloque de la página (normalmente la portada) */
  first?: boolean
  /** Posición del bloque en la página */
  index: number
  /** Todos los bloques de la página (para leer, p. ej., las cifras desde la portada) */
  blocks: Block[]
  /** Slug de la página del builder: 'inicio', 'nosotros', 'casos-de-exito', 'cultura-msa', 'privacidad'… */
  page: string
  /** Migas de pan (solo en el primer bloque de páginas internas) */
  breadcrumbs?: Crumb[]
}

export type BlockOverrides = { [K in BlockType]?: (props: OverrideProps<K>) => R }

export type TeamGroupEntry = { group: TeamGroup | null; people: Team[] }

/** Páginas con ruta fija (fuera del builder). Cada una recibe los datos ya cargados. */
export type PageOverrides = {
  /** /servicios */
  services?: (props: { site: Site; services: Service[]; crumbs: Crumb[] }) => R
  /** /servicios/[slug] */
  service?: (props: { site: Site; service: Service; crumbs: Crumb[] }) => R
  /** /equipo */
  team?: (props: { site: Site; groups: TeamGroupEntry[]; crumbs: Crumb[] }) => R
  /** /blog */
  blog?: (props: { site: Site; posts: Post[]; crumbs: Crumb[] }) => R
  /** /blog/[slug] */
  post?: (props: { site: Site; post: Post; related: Post[]; crumbs: Crumb[] }) => R
  /** /contacto */
  contact?: (props: { site: Site; services: Service[]; crumbs: Crumb[] }) => R
}

export type DesignModule = {
  blocks?: BlockOverrides
  pages?: PageOverrides
  /** Pie de página propio (si no, el general con los tokens de la propuesta) */
  Footer?: (props: { site: Site }) => R
}
