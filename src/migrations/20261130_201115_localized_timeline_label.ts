import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_timeline_items_locales" ADD COLUMN "year" varchar;
  ALTER TABLE "_pages_v_blocks_timeline_items_locales" ADD COLUMN "year" varchar;
  -- Conserva las etiquetas actuales en todos los idiomas existentes antes de borrar la columna.
  UPDATE "pages_blocks_timeline_items_locales" l SET "year" = i."year" FROM "pages_blocks_timeline_items" i WHERE l."_parent_id" = i."id";
  UPDATE "_pages_v_blocks_timeline_items_locales" l SET "year" = i."year" FROM "_pages_v_blocks_timeline_items" i WHERE l."_parent_id" = i."id";
  ALTER TABLE "pages_blocks_timeline_items" DROP COLUMN "year";
  ALTER TABLE "_pages_v_blocks_timeline_items" DROP COLUMN "year";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_timeline_items" ADD COLUMN "year" varchar;
  ALTER TABLE "_pages_v_blocks_timeline_items" ADD COLUMN "year" varchar;
  UPDATE "pages_blocks_timeline_items" i SET "year" = l."year" FROM "pages_blocks_timeline_items_locales" l WHERE l."_parent_id" = i."id" AND l."_locale" = 'es';
  UPDATE "_pages_v_blocks_timeline_items" i SET "year" = l."year" FROM "_pages_v_blocks_timeline_items_locales" l WHERE l."_parent_id" = i."id" AND l."_locale" = 'es';
  ALTER TABLE "pages_blocks_timeline_items_locales" DROP COLUMN "year";
  ALTER TABLE "_pages_v_blocks_timeline_items_locales" DROP COLUMN "year";`)
}
