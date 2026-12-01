/**
 * One-time setup (runs before TypeORM can connect, so it uses a plain pg client): creates the database (and role, if missing) described by DATABASE_URL.
 *
 * By default it connects with the DATABASE_URL credentials to the "postgres" maintenance DB.
 * If those credentials can't create databases, pass an admin connection string instead:
 *   PG_ADMIN_URL=postgres://postgres:<password>@localhost:5432/postgres npm run db:create
 */
import { Client } from "pg";
import { config } from "../../config/env";

const IDENT = /^[a-z_][a-z0-9_]*$/i;

async function create() {
  const target = new URL(config.databaseUrl);
  const role = decodeURIComponent(target.username);
  const password = decodeURIComponent(target.password);
  const database = target.pathname.replace(/^\//, "");
  if (!IDENT.test(role) || !IDENT.test(database)) {
    throw new Error("Role and database names in DATABASE_URL must be simple identifiers.");
  }

  const fallbackAdmin = new URL(config.databaseUrl);
  fallbackAdmin.pathname = "/postgres";
  const admin = new Client({ connectionString: process.env.PG_ADMIN_URL ?? fallbackAdmin.toString() });
  await admin.connect();
  try {
    // Create the application role only if it doesn't exist — never modify an existing role.
    const roleExists = await admin.query("SELECT 1 FROM pg_roles WHERE rolname = $1", [role]);
    if (!roleExists.rowCount) {
      const { rows } = await admin.query<{ sql: string }>(
        "SELECT format('CREATE ROLE %I LOGIN PASSWORD %L', $1::text, $2::text) AS sql",
        [role, password],
      );
      await admin.query(rows[0].sql);
      console.log(`Created role "${role}".`);
    }

    const dbExists = await admin.query("SELECT 1 FROM pg_database WHERE datname = $1", [database]);
    if (dbExists.rowCount) {
      console.log(`Database "${database}" already exists.`);
    } else {
      await admin.query(`CREATE DATABASE "${database}" OWNER "${role}"`);
      console.log(`Created database "${database}".`);
    }
  } finally {
    await admin.end();
  }
}

create().catch((err) => {
  console.error("Database creation failed:", err.message ?? err);
  process.exitCode = 1;
});
