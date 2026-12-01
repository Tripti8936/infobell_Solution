import path from "path";
import dotenv from "dotenv";

// Paths are relative to this file, so they work from both src/ (tsx) and dist/ (node).
const SERVER_ROOT = path.resolve(__dirname, "../..");

dotenv.config({ path: path.join(SERVER_ROOT, ".env") });

function required(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable ${name}. Copy .env.example to .env and fill it in.`);
  }
  return value;
}

const nodeEnv = process.env.NODE_ENV ?? "development";

export const config = {
  nodeEnv,
  isProd: nodeEnv === "production",
  port: Number(process.env.PORT ?? 5000),
  databaseUrl: required("DATABASE_URL"),
  /** Set DB_LOGGING=true to print every SQL query TypeORM runs. */
  dbLogging: process.env.DB_LOGGING === "true",
  jwtSecret: required("JWT_SECRET"),
  jwtExpiresIn: process.env.JWT_EXPIRES_IN ?? "7d",
  clientOrigin: process.env.CLIENT_ORIGIN ?? "http://localhost:5173",
  uploadsDir: path.join(SERVER_ROOT, "uploads"),
  clientDistDir: path.resolve(SERVER_ROOT, "../client/dist"),
  authCookieName: "infobell_token",
} as const;
