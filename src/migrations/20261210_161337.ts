import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "clinics" ADD COLUMN "specific_subject_id" integer;
  ALTER TABLE "clinics" ADD CONSTRAINT "clinics_specific_subject_id_subjects_id_fk" FOREIGN KEY ("specific_subject_id") REFERENCES "public"."subjects"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "clinics_specific_subject_idx" ON "clinics" USING btree ("specific_subject_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "clinics" DROP CONSTRAINT "clinics_specific_subject_id_subjects_id_fk";
  
  DROP INDEX "clinics_specific_subject_idx";
  ALTER TABLE "clinics" DROP COLUMN "specific_subject_id";`)
}
