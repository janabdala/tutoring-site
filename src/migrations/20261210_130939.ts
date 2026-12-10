
import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
    CREATE TYPE "public"."enum_clinics_subject" AS ENUM(
      'mathematics',
      'accounting',
      'statistics',
      'economics'
    );

    ALTER TABLE "clinics"
    ADD COLUMN "subject" "enum_clinics_subject";

    UPDATE "clinics"
    SET "subject" = CASE
      WHEN LOWER("name") LIKE '%accounting%' THEN 'accounting'
      WHEN LOWER("name") LIKE '%statistics%' THEN 'statistics'
      WHEN LOWER("name") LIKE '%economics%' THEN 'economics'
      ELSE 'mathematics'
    END::"enum_clinics_subject";

    ALTER TABLE "clinics"
    ALTER COLUMN "subject" SET NOT NULL;
  `)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
    ALTER TABLE "clinics" DROP COLUMN "subject";
    DROP TYPE "public"."enum_clinics_subject";
  `)
}
