/**
 * Runs or reverts migrations using the app's DataSource.
 *   npm run db:migrate          -> apply all pending migrations
 *   npm run db:migrate:revert   -> undo the most recent migration
 */
import { AppDataSource, connectDatabase, disconnectDatabase } from "../data-source";

async function main() {
  const revert = process.argv.includes("--revert");
  await connectDatabase();

  if (revert) {
    await AppDataSource.undoLastMigration({ transaction: "all" });
    console.log("Reverted the last migration.");
    return;
  }

  const applied = await AppDataSource.runMigrations({ transaction: "all" });
  if (applied.length === 0) {
    console.log("Database schema is up to date.");
  } else {
    for (const migration of applied) console.log(`Applied ${migration.name}`);
  }
}

main()
  .catch((err) => {
    console.error("Migration failed:", err);
    process.exitCode = 1;
  })
  .finally(disconnectDatabase);
