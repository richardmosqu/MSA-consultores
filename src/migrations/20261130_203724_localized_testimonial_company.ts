import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "testimonials_locales" ADD COLUMN "company" varchar;
  -- Conserva la empresa actual en todos los idiomas existentes antes de borrar la columna.
  UPDATE "testimonials_locales" l SET "company" = t."company" FROM "testimonials" t WHERE l."_parent_id" = t."id";
  ALTER TABLE "testimonials" DROP COLUMN "company";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "testimonials" ADD COLUMN "company" varchar;
  UPDATE "testimonials" t SET "company" = l."company" FROM "testimonials_locales" l WHERE l."_parent_id" = t."id" AND l."_locale" = 'es';
  ALTER TABLE "testimonials_locales" DROP COLUMN "company";`)
}
