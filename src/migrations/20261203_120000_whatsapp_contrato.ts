import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

// WhatsApp de la firma según el contrato (Anexo A, punto 5): +507 6090-8626.
// Solo cambia el valor si sigue siendo el provisional del Excel (+507 6613-2498): no pisa lo que se haya
// editado en el panel.
export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
  UPDATE "site_settings" SET "whatsapp_number" = '50760908626' WHERE "whatsapp_number" = '50766132498';`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
  UPDATE "site_settings" SET "whatsapp_number" = '50766132498' WHERE "whatsapp_number" = '50760908626';`)
}
