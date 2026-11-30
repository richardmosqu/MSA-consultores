// Lista los textos en español que hay que traducir (para preparar src/seed/translations/*.json).
// Uso: STRINGS_OUT=/ruta/strings.json pnpm payload run src/seed/collect-strings.ts
import fs from 'fs'
import { getPayload } from 'payload'
import config from '@payload-config'
import { localizeContent } from './localize'

const payload = await getPayload({ config })
const seen = new Set<string>()
await localizeContent(
  payload,
  'en',
  (text) => {
    if (/[a-záéíóúñ]/i.test(text)) seen.add(text)
    return undefined
  },
  { dryRun: true },
)
const out = process.env.STRINGS_OUT || 'strings-es.json'
fs.writeFileSync(out, JSON.stringify([...seen], null, 2))
payload.logger.info(`Textos a traducir: ${seen.size} → ${out}`)
process.exit(0)
