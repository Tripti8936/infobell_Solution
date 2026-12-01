import fs from "fs";
import path from "path";
import express, { type Express } from "express";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import { ApolloServer } from "@apollo/server";
import { expressMiddleware } from "@as-integrations/express5";
import { unwrapResolverError } from "@apollo/server/errors";
import { config } from "./config/env";
import { AppDataSource } from "./database/data-source";
import { createSchema } from "./graphql/schema";
import { buildContext, type Context } from "./graphql/context";

async function createApolloServer(): Promise<ApolloServer<Context>> {
  const apollo = new ApolloServer<Context>({
    schema: await createSchema(),
    introspection: !config.isProd,
    formatError: (formatted, error) => {
      // Never leak internal errors (DB, etc.) to clients.
      if (formatted.extensions?.code === "INTERNAL_SERVER_ERROR") {
        console.error(unwrapResolverError(error));
        return { message: "Internal server error", extensions: { code: "INTERNAL_SERVER_ERROR" } };
      }
      return formatted;
    },
  });
  await apollo.start();
  return apollo;
}

/** Builds the Express app. Expects the database to be connected already. */
export async function createApp(): Promise<{ app: Express; apollo: ApolloServer<Context> }> {
  const app = express();

  app.use(
    helmet({
      // Apollo Sandbox (dev) and the Google Maps iframe need a relaxed CSP; images are loaded by the client app.
      contentSecurityPolicy: false,
      crossOriginEmbedderPolicy: false,
      crossOriginResourcePolicy: { policy: "cross-origin" },
    }),
  );
  app.use(cors({ origin: config.clientOrigin, credentials: true }));
  app.use(cookieParser());

  // All site images/files live on the server.
  app.use("/uploads", express.static(config.uploadsDir, { maxAge: "7d", fallthrough: false }));

  const apollo = await createApolloServer();
  app.use("/graphql", express.json({ limit: "100kb" }), expressMiddleware(apollo, { context: buildContext }));

  app.get("/health", async (_req, res) => {
    await AppDataSource.query("SELECT 1");
    res.json({ ok: true });
  });

  // Production: serve the built React app from the same origin.
  if (fs.existsSync(config.clientDistDir)) {
    app.use(express.static(config.clientDistDir));
    app.get(/^\/(?!graphql|uploads).*/, (_req, res) => {
      res.sendFile(path.join(config.clientDistDir, "index.html"));
    });
  }

  return { app, apollo };
}
