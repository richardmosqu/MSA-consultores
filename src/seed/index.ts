/**
 * Carga inicial de contenido (idempotente: se puede correr varias veces).
 *   pnpm seed
 * Crea o actualiza: ajustes del sitio, servicios, grupos y personas del equipo,
 * testimonios y las páginas del builder (inicio, nosotros, casos de éxito, cultura MSA, privacidad).
 * Si se definen SEED_ADMIN_EMAIL y SEED_ADMIN_PASSWORD crea además un usuario administrador.
 */
import config from '@payload-config'
import { getPayload } from 'payload'
import { seedContent } from './seed'

const payload = await getPayload({ config })

// Top-level await: `payload run` termina el proceso apenas se resuelve el import.
try {
  await seedContent(payload, {
    adminEmail: process.env.SEED_ADMIN_EMAIL,
    adminPassword: process.env.SEED_ADMIN_PASSWORD,
  })
  process.exit(0)
} catch (err) {
  console.error(err)
  process.exit(1)
}
