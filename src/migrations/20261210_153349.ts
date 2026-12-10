import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "subjects" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"slug" varchar NOT NULL,
  	"description" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "tutors" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"slug" varchar NOT NULL,
  	"bio" varchar NOT NULL,
  	"email" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "tutors_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"subjects_id" integer
  );
  
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "subjects_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "tutors_id" integer;
  ALTER TABLE "tutors_rels" ADD CONSTRAINT "tutors_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."tutors"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "tutors_rels" ADD CONSTRAINT "tutors_rels_subjects_fk" FOREIGN KEY ("subjects_id") REFERENCES "public"."subjects"("id") ON DELETE cascade ON UPDATE no action;
  CREATE UNIQUE INDEX "subjects_slug_idx" ON "subjects" USING btree ("slug");
  CREATE INDEX "subjects_updated_at_idx" ON "subjects" USING btree ("updated_at");
  CREATE INDEX "subjects_created_at_idx" ON "subjects" USING btree ("created_at");
  CREATE UNIQUE INDEX "tutors_slug_idx" ON "tutors" USING btree ("slug");
  CREATE INDEX "tutors_updated_at_idx" ON "tutors" USING btree ("updated_at");
  CREATE INDEX "tutors_created_at_idx" ON "tutors" USING btree ("created_at");
  CREATE INDEX "tutors_rels_order_idx" ON "tutors_rels" USING btree ("order");
  CREATE INDEX "tutors_rels_parent_idx" ON "tutors_rels" USING btree ("parent_id");
  CREATE INDEX "tutors_rels_path_idx" ON "tutors_rels" USING btree ("path");
  CREATE INDEX "tutors_rels_subjects_id_idx" ON "tutors_rels" USING btree ("subjects_id");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_subjects_fk" FOREIGN KEY ("subjects_id") REFERENCES "public"."subjects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_tutors_fk" FOREIGN KEY ("tutors_id") REFERENCES "public"."tutors"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_subjects_id_idx" ON "payload_locked_documents_rels" USING btree ("subjects_id");
  CREATE INDEX "payload_locked_documents_rels_tutors_id_idx" ON "payload_locked_documents_rels" USING btree ("tutors_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "subjects" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "tutors" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "tutors_rels" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "subjects" CASCADE;
  DROP TABLE "tutors" CASCADE;
  DROP TABLE "tutors_rels" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_subjects_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_tutors_fk";
  
  DROP INDEX "payload_locked_documents_rels_subjects_id_idx";
  DROP INDEX "payload_locked_documents_rels_tutors_id_idx";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "subjects_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "tutors_id";`)
}
