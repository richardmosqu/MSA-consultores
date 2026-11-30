import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_tools_show" AS ENUM('calendar', 'itbms', 'xiii');
  CREATE TYPE "public"."enum_pages_blocks_tools_theme" AS ENUM('light', 'mist', 'dark');
  CREATE TYPE "public"."enum_pages_blocks_gallery_link_type" AS ENUM('booking', 'whatsapp', 'internal', 'custom', 'none');
  CREATE TYPE "public"."enum_pages_blocks_gallery_link_route" AS ENUM('inicio', 'nosotros', 'equipo', 'servicios', 'casos-de-exito', 'cultura-msa', 'blog', 'contacto', 'privacidad');
  CREATE TYPE "public"."enum_pages_blocks_gallery_theme" AS ENUM('light', 'mist', 'dark');
  CREATE TYPE "public"."enum__pages_v_blocks_tools_show" AS ENUM('calendar', 'itbms', 'xiii');
  CREATE TYPE "public"."enum__pages_v_blocks_tools_theme" AS ENUM('light', 'mist', 'dark');
  CREATE TYPE "public"."enum__pages_v_blocks_gallery_link_type" AS ENUM('booking', 'whatsapp', 'internal', 'custom', 'none');
  CREATE TYPE "public"."enum__pages_v_blocks_gallery_link_route" AS ENUM('inicio', 'nosotros', 'equipo', 'servicios', 'casos-de-exito', 'cultura-msa', 'blog', 'contacto', 'privacidad');
  CREATE TYPE "public"."enum__pages_v_blocks_gallery_theme" AS ENUM('light', 'mist', 'dark');
  CREATE TABLE "pages_blocks_tools_show" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_pages_blocks_tools_show",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_tools" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"theme" "enum_pages_blocks_tools_theme" DEFAULT 'light',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_tools_locales" (
  	"eyebrow" varchar,
  	"title" varchar,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_pages_blocks_gallery_link_type" DEFAULT 'booking',
  	"link_route" "enum_pages_blocks_gallery_link_route",
  	"link_url" varchar,
  	"theme" "enum_pages_blocks_gallery_theme" DEFAULT 'light',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_gallery_locales" (
  	"eyebrow" varchar,
  	"title" varchar,
  	"intro" varchar,
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_tools_show" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__pages_v_blocks_tools_show",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_tools" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"theme" "enum__pages_v_blocks_tools_theme" DEFAULT 'light',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_tools_locales" (
  	"eyebrow" varchar,
  	"title" varchar,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_type" "enum__pages_v_blocks_gallery_link_type" DEFAULT 'booking',
  	"link_route" "enum__pages_v_blocks_gallery_link_route",
  	"link_url" varchar,
  	"theme" "enum__pages_v_blocks_gallery_theme" DEFAULT 'light',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_gallery_locales" (
  	"eyebrow" varchar,
  	"title" varchar,
  	"intro" varchar,
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  ALTER TABLE "pages_rels" ADD COLUMN "media_id" integer;
  ALTER TABLE "_pages_v_rels" ADD COLUMN "media_id" integer;
  ALTER TABLE "site_settings" ADD COLUMN "seed_version" numeric;
  ALTER TABLE "pages_blocks_tools_show" ADD CONSTRAINT "pages_blocks_tools_show_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."pages_blocks_tools"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_tools" ADD CONSTRAINT "pages_blocks_tools_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_tools_locales" ADD CONSTRAINT "pages_blocks_tools_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_tools"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_gallery" ADD CONSTRAINT "pages_blocks_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_gallery_locales" ADD CONSTRAINT "pages_blocks_gallery_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_tools_show" ADD CONSTRAINT "_pages_v_blocks_tools_show_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_pages_v_blocks_tools"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_tools" ADD CONSTRAINT "_pages_v_blocks_tools_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_tools_locales" ADD CONSTRAINT "_pages_v_blocks_tools_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_tools"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_gallery" ADD CONSTRAINT "_pages_v_blocks_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_gallery_locales" ADD CONSTRAINT "_pages_v_blocks_gallery_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_gallery"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_tools_show_order_idx" ON "pages_blocks_tools_show" USING btree ("order");
  CREATE INDEX "pages_blocks_tools_show_parent_idx" ON "pages_blocks_tools_show" USING btree ("parent_id");
  CREATE INDEX "pages_blocks_tools_order_idx" ON "pages_blocks_tools" USING btree ("_order");
  CREATE INDEX "pages_blocks_tools_parent_id_idx" ON "pages_blocks_tools" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_tools_path_idx" ON "pages_blocks_tools" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_tools_locales_locale_parent_id_unique" ON "pages_blocks_tools_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_tools_locales_parent_id_idx" ON "pages_blocks_tools_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_gallery_order_idx" ON "pages_blocks_gallery" USING btree ("_order");
  CREATE INDEX "pages_blocks_gallery_parent_id_idx" ON "pages_blocks_gallery" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_gallery_path_idx" ON "pages_blocks_gallery" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_gallery_locales_locale_parent_id_unique" ON "pages_blocks_gallery_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_gallery_locales_parent_id_idx" ON "pages_blocks_gallery_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_tools_show_order_idx" ON "_pages_v_blocks_tools_show" USING btree ("order");
  CREATE INDEX "_pages_v_blocks_tools_show_parent_idx" ON "_pages_v_blocks_tools_show" USING btree ("parent_id");
  CREATE INDEX "_pages_v_blocks_tools_order_idx" ON "_pages_v_blocks_tools" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_tools_parent_id_idx" ON "_pages_v_blocks_tools" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_tools_path_idx" ON "_pages_v_blocks_tools" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_tools_locales_locale_parent_id_unique" ON "_pages_v_blocks_tools_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_tools_locales_parent_id_idx" ON "_pages_v_blocks_tools_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_gallery_order_idx" ON "_pages_v_blocks_gallery" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_gallery_parent_id_idx" ON "_pages_v_blocks_gallery" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_gallery_path_idx" ON "_pages_v_blocks_gallery" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_gallery_locales_locale_parent_id_unique" ON "_pages_v_blocks_gallery_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_gallery_locales_parent_id_idx" ON "_pages_v_blocks_gallery_locales" USING btree ("_parent_id");
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_rels_media_id_idx" ON "pages_rels" USING btree ("media_id");
  CREATE INDEX "_pages_v_rels_media_id_idx" ON "_pages_v_rels" USING btree ("media_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_tools_show" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_tools" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_tools_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_gallery" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_gallery_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_tools_show" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_tools" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_tools_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_gallery" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_gallery_locales" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "pages_blocks_tools_show" CASCADE;
  DROP TABLE "pages_blocks_tools" CASCADE;
  DROP TABLE "pages_blocks_tools_locales" CASCADE;
  DROP TABLE "pages_blocks_gallery" CASCADE;
  DROP TABLE "pages_blocks_gallery_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_tools_show" CASCADE;
  DROP TABLE "_pages_v_blocks_tools" CASCADE;
  DROP TABLE "_pages_v_blocks_tools_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_gallery" CASCADE;
  DROP TABLE "_pages_v_blocks_gallery_locales" CASCADE;
  ALTER TABLE "pages_rels" DROP CONSTRAINT "pages_rels_media_fk";
  
  ALTER TABLE "_pages_v_rels" DROP CONSTRAINT "_pages_v_rels_media_fk";
  
  DROP INDEX "pages_rels_media_id_idx";
  DROP INDEX "_pages_v_rels_media_id_idx";
  ALTER TABLE "pages_rels" DROP COLUMN "media_id";
  ALTER TABLE "_pages_v_rels" DROP COLUMN "media_id";
  ALTER TABLE "site_settings" DROP COLUMN "seed_version";
  DROP TYPE "public"."enum_pages_blocks_tools_show";
  DROP TYPE "public"."enum_pages_blocks_tools_theme";
  DROP TYPE "public"."enum_pages_blocks_gallery_link_type";
  DROP TYPE "public"."enum_pages_blocks_gallery_link_route";
  DROP TYPE "public"."enum_pages_blocks_gallery_theme";
  DROP TYPE "public"."enum__pages_v_blocks_tools_show";
  DROP TYPE "public"."enum__pages_v_blocks_tools_theme";
  DROP TYPE "public"."enum__pages_v_blocks_gallery_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_gallery_link_route";
  DROP TYPE "public"."enum__pages_v_blocks_gallery_theme";`)
}
