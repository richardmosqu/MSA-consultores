// Traducción del contenido inicial a los demás idiomas. Recorre cada documento según la definición
// de sus campos y reemplaza solo los textos de campos localizados (text, textarea y richText),
// usando un diccionario "texto en español → traducción" (src/seed/translations/<idioma>.json).
// Los ids de filas (arrays y bloques) se conservan: así el español no se pierde al guardar otro idioma.
import type { FlattenedField, Payload } from 'payload'

type Translate = (text: string) => string | undefined
type Data = Record<string, unknown>

function translateRich(node: unknown, tr: Translate): unknown {
  if (Array.isArray(node)) return node.map((n) => translateRich(n, tr))
  if (!node || typeof node !== 'object') return node
  const out: Data = { ...(node as Data) }
  if (out.type === 'text' && typeof out.text === 'string') out.text = tr(out.text) ?? out.text
  if (out.children) out.children = translateRich(out.children, tr)
  if (out.root) out.root = translateRich(out.root, tr)
  return out
}

/** Copia de `data` con los textos localizados traducidos. `inLocalized`: dentro de un campo localizado. */
export function localizeData(fields: FlattenedField[], data: Data, tr: Translate, inLocalized = false): Data {
  const out: Data = { ...data }
  for (const field of fields) {
    if (!('name' in field)) continue
    const value = data[field.name]
    if (value == null) continue
    const localized = inLocalized || Boolean('localized' in field && field.localized)
    switch (field.type) {
      case 'text':
      case 'textarea':
        if (localized && typeof value === 'string') out[field.name] = tr(value) ?? value
        break
      case 'richText':
        if (localized) out[field.name] = translateRich(value, tr)
        break
      case 'group':
      case 'tab':
        out[field.name] = localizeData(field.flattenedFields, value as Data, tr, localized)
        break
      case 'array':
        out[field.name] = (value as Data[]).map((row) => localizeData(field.flattenedFields, row, tr, localized))
        break
      case 'blocks':
        out[field.name] = (value as Data[]).map((row) => {
          const block = field.blocks.find((b) => b.slug === row.blockType)
          return block ? localizeData(block.flattenedFields, row, tr, localized) : row
        })
        break
    }
  }
  return out
}

const strip = ({ id: _id, createdAt: _c, updatedAt: _u, ...rest }: Data) => rest

type Collection = 'pages' | 'services' | 'posts' | 'team' | 'team-groups' | 'testimonials'

/** Recorre todo el contenido traducible y aplica `tr` en el idioma `locale` (o solo recolecta si `dryRun`). */
export async function localizeContent(
  payload: Payload,
  locale: string,
  tr: Translate,
  { dryRun = false, collections = ['team-groups', 'team', 'testimonials', 'services', 'posts', 'pages'] as Collection[] } = {},
) {
  const ctx = { disableRevalidate: true }
  for (const slug of collections) {
    const { flattenedFields: flattened, versions } = payload.collections[slug].config
    const { docs } = await payload.find({ collection: slug, locale: 'es', depth: 0, limit: 500, context: ctx, pagination: false })
    for (const doc of docs as unknown as Data[]) {
      const data = localizeData(flattened, strip(doc), tr)
      if (dryRun) continue
      await payload.update({
        collection: slug,
        id: doc.id as number,
        locale: locale as 'en',
        depth: 0,
        context: ctx,
        data: { ...data, ...(versions && versions.drafts ? { _status: 'published' } : {}) } as never,
      })
    }
  }

  const global = payload.globals.config.find((g) => g.slug === 'site-settings')
  if (global) {
    const settings = (await payload.findGlobal({ slug: 'site-settings', locale: 'es', depth: 0 })) as unknown as Data
    const data = localizeData(global.flattenedFields, strip(settings), tr)
    if (!dryRun) await payload.updateGlobal({ slug: 'site-settings', locale: locale as 'en', depth: 0, context: ctx, data: data as never })
  }
}
