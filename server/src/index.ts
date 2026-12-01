import "reflect-metadata"; // must load before any decorated class
import { config } from "./config/env";
import { connectDatabase, disconnectDatabase } from "./database/data-source";
import { createApp } from "./app";

async function main() {
  await connectDatabase();
  console.log("Database connected.");

  const { app, apollo } = await createApp();
  const server = app.listen(config.port, () => {
    console.log(`Server ready at http://localhost:${config.port}/graphql`);
  });

  const shutdown = async (signal: string) => {
    console.log(`${signal} received, shutting down...`);
    server.close();
    await apollo.stop();
    await disconnectDatabase();
    process.exit(0);
  };
  process.once("SIGINT", () => void shutdown("SIGINT"));
  process.once("SIGTERM", () => void shutdown("SIGTERM"));
}

main().catch(async (err) => {
  console.error("Failed to start server:", err);
  await disconnectDatabase();
  process.exit(1);
});
