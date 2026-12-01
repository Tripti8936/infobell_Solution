import type { MigrationInterface, QueryRunner } from "typeorm";

/**
 * Initial schema. Uses IF NOT EXISTS so databases created by the old schema.sql
 * (before TypeORM) adopt this migration without errors or data loss.
 * Constraint names match the entity decorators, so `migration:generate` starts from a clean diff.
 */
export class InitialSchema1795996800000 implements MigrationInterface {
  name = "InitialSchema1795996800000";

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS users (
        id            SERIAL      NOT NULL,
        name          TEXT        NOT NULL,
        email         TEXT        NOT NULL,
        phone         TEXT        NOT NULL,
        company       TEXT,
        password_hash TEXT        NOT NULL,
        created_at    TIMESTAMPTZ NOT NULL DEFAULT now(),
        CONSTRAINT users_pkey PRIMARY KEY (id)
      )
    `);
    await queryRunner.query(`CREATE UNIQUE INDEX IF NOT EXISTS users_email_lower_idx ON users (lower(email))`);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS categories (
        id         SERIAL  NOT NULL,
        title      TEXT    NOT NULL,
        sort_order INTEGER NOT NULL,
        CONSTRAINT categories_pkey PRIMARY KEY (id),
        CONSTRAINT categories_title_key UNIQUE (title)
      )
    `);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS products (
        id          SERIAL  NOT NULL,
        category_id INTEGER NOT NULL,
        slug        TEXT    NOT NULL,
        name        TEXT    NOT NULL,
        image_path  TEXT    NOT NULL,
        sort_order  INTEGER NOT NULL,
        CONSTRAINT products_pkey PRIMARY KEY (id),
        CONSTRAINT products_slug_key UNIQUE (slug),
        CONSTRAINT products_category_id_fkey FOREIGN KEY (category_id)
          REFERENCES categories(id) ON DELETE CASCADE
      )
    `);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS product_pages (
        slug        TEXT NOT NULL,
        title       TEXT NOT NULL,
        description TEXT NOT NULL,
        CONSTRAINT product_pages_pkey PRIMARY KEY (slug)
      )
    `);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS product_items (
        id         SERIAL       NOT NULL,
        page_slug  TEXT         NOT NULL,
        name       TEXT         NOT NULL,
        brand      TEXT         NOT NULL,
        image_path TEXT         NOT NULL,
        price      TEXT         NOT NULL,
        rating     NUMERIC(2,1) NOT NULL,
        features   TEXT[]       NOT NULL DEFAULT '{}',
        sort_order INTEGER      NOT NULL,
        CONSTRAINT product_items_pkey PRIMARY KEY (id),
        CONSTRAINT product_items_page_slug_fkey FOREIGN KEY (page_slug)
          REFERENCES product_pages(slug) ON DELETE CASCADE
      )
    `);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS brands (
        id         SERIAL  NOT NULL,
        section    TEXT    NOT NULL,
        name       TEXT    NOT NULL,
        logo_path  TEXT    NOT NULL,
        sort_order INTEGER NOT NULL,
        CONSTRAINT brands_pkey PRIMARY KEY (id),
        CONSTRAINT brands_section_sort_order_key UNIQUE (section, sort_order),
        CONSTRAINT brands_section_check CHECK (section IN ('service', 'trusted'))
      )
    `);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS contact_messages (
        id         SERIAL      NOT NULL,
        name       TEXT        NOT NULL,
        phone      TEXT        NOT NULL,
        email      TEXT        NOT NULL,
        message    TEXT        NOT NULL,
        created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
        CONSTRAINT contact_messages_pkey PRIMARY KEY (id)
      )
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE IF EXISTS contact_messages`);
    await queryRunner.query(`DROP TABLE IF EXISTS brands`);
    await queryRunner.query(`DROP TABLE IF EXISTS product_items`);
    await queryRunner.query(`DROP TABLE IF EXISTS product_pages`);
    await queryRunner.query(`DROP TABLE IF EXISTS products`);
    await queryRunner.query(`DROP TABLE IF EXISTS categories`);
    await queryRunner.query(`DROP TABLE IF EXISTS users`);
  }
}
