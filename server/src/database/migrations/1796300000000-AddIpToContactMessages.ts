import type { MigrationInterface, QueryRunner } from "typeorm";

/** Adds an ip column to contact_messages so submitContact can be rate-limited per IP. */
export class AddIpToContactMessages1796300000000 implements MigrationInterface {
  name = "AddIpToContactMessages1796300000000";

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE contact_messages
        ADD COLUMN IF NOT EXISTS ip TEXT NOT NULL DEFAULT ''
    `);
    await queryRunner.query(`CREATE INDEX IF NOT EXISTS contact_messages_ip_created_at_idx ON contact_messages (ip, created_at)`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP INDEX IF EXISTS contact_messages_ip_created_at_idx`);
    await queryRunner.query(`ALTER TABLE contact_messages DROP COLUMN IF EXISTS ip`);
  }
}
