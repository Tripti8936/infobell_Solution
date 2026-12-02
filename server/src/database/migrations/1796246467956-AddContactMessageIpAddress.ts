import type { MigrationInterface, QueryRunner } from "typeorm";

/** Adds the submitter IP used to rate limit contact-form submissions. */
export class AddContactMessageIpAddress1796246467956 implements MigrationInterface {
  name = "AddContactMessageIpAddress1796246467956";

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE contact_messages ADD COLUMN IF NOT EXISTS ip_address TEXT`);
    await queryRunner.query(
      `CREATE INDEX IF NOT EXISTS contact_messages_ip_created_at_idx ON contact_messages (ip_address, created_at)`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP INDEX IF EXISTS contact_messages_ip_created_at_idx`);
    await queryRunner.query(`ALTER TABLE contact_messages DROP COLUMN IF EXISTS ip_address`);
  }
}
