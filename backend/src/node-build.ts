import path from "path";

import { getEnv } from "./config/env";
import { createServer } from "./index";

const env = getEnv();
const distPath = path.join(import.meta.dirname, "../dist");
const app = createServer({
  serveStaticAssets: true,
  staticDistPath: distPath,
});

const server = app.listen(env.PORT, () => {
  console.log(`Server listening on http://localhost:${env.PORT}`);
  console.log(`API health endpoint: http://localhost:${env.PORT}/api/health`);
});

const shutdown = (signal: NodeJS.Signals) => {
  console.log(`Received ${signal}. Shutting down gracefully.`);

  server.close(() => {
    process.exit(0);
  });
};

process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("SIGINT", () => shutdown("SIGINT"));
