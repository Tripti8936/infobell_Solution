/**
 * Database connection. This is the only place that knows how to reach Postgres.
 *
 * - The app calls connectDatabase() on startup and disconnectDatabase() on shutdown.
 * - The TypeORM CLI uses this file too (see the migration:* scripts in package.json),
 *   so it must export exactly one DataSource.
 */
import "reflect-metadata";
import path from "path";
import { DataSource } from "typeorm";
import { config } from "../config/env";
import { entities } from "../entities";

export const AppDataSource = new DataSource({
  type: "postgres",
  url: config.databaseUrl,
  entities,
  // Matches .ts under tsx and .js in dist/.
  migrations: [path.join(__dirname, "migrations", "*.{ts,js}")],
  migrationsTableName: "migrations",
  // The schema is only changed through migrations, never auto-synced.
  synchronize: false,
  migrationsRun: false,
  logging: config.dbLogging ? "all" : ["error", "warn"],
  extra: {
    max: 10, // pool size
  },
});

export async function connectDatabase(): Promise<DataSource> {
  if (!AppDataSource.isInitialized) {
    await AppDataSource.initialize();
  }
  return AppDataSource;
}

export async function disconnectDatabase(): Promise<void> {
  if (AppDataSource.isInitialized) {
    await AppDataSource.destroy();
  }
}
