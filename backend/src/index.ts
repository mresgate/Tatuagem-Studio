import cors, { type CorsOptions } from "cors";
import express from "express";
import path from "path";

import { getEnv, type AppEnv } from "./config/env";
import { errorHandler } from "./middleware/error-handler";
import { attachRequestContext } from "./middleware/request-context";
import { createRateLimit } from "./middleware/rate-limit";
import { setSecurityHeaders } from "./middleware/security-headers";
import { handleDemo } from "./routes/demo";
import { handleHealth } from "./routes/health";

interface CreateServerOptions {
  serveStaticAssets?: boolean;
  staticDistPath?: string;
}

const createCorsError = (origin?: string) =>
  Object.assign(new Error(`Origin ${origin ?? "unknown"} is not allowed.`), {
    statusCode: 403,
    expose: true,
  });

const createCorsOptions = (env: AppEnv): CorsOptions => ({
  origin(origin, callback) {
    if (!origin) {
      callback(null, true);
      return;
    }

    if (env.ALLOWED_ORIGINS.includes(origin)) {
      callback(null, true);
      return;
    }

    callback(createCorsError(origin));
  },
  credentials: false,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Authorization", "Content-Type", "X-Request-Id"],
  exposedHeaders: ["X-Request-Id"],
  maxAge: 86400,
});

export const createServer = ({
  serveStaticAssets = false,
  staticDistPath,
}: CreateServerOptions = {}) => {
  const env = getEnv();
  const app = express();
  const corsOptions = createCorsOptions(env);

  app.disable("x-powered-by");
  app.set("trust proxy", env.TRUST_PROXY_HOPS);

  app.use(attachRequestContext);
  app.use(setSecurityHeaders);
  app.use(express.json({ limit: env.API_BODY_LIMIT, strict: true }));
  app.use(express.urlencoded({ extended: false, limit: env.API_BODY_LIMIT }));

  app.get("/health", handleHealth);
  app.options("/api/*", cors(corsOptions));

  const apiRouter = express.Router();

  apiRouter.use(cors(corsOptions));
  apiRouter.use(
    createRateLimit({
      windowMs: 15 * 60 * 1000,
      max: env.IS_PRODUCTION ? 200 : 1000,
      message: "Too many API requests. Please try again later.",
    }),
  );
  apiRouter.use((_req, res, next) => {
    res.setHeader("Cache-Control", "no-store");
    next();
  });

  apiRouter.get("/ping", (_req, res) => {
    res.status(200).json({
      message: "Tattoo Studio backend is ready.",
      requestId: res.locals.requestId,
    });
  });
  apiRouter.get("/health", handleHealth);
  apiRouter.get("/demo", handleDemo);
  apiRouter.use((req, res) => {
    res.status(404).json({
      message: `API route ${req.originalUrl} was not found.`,
      requestId: res.locals.requestId,
    });
  });

  app.use("/api", apiRouter);

  if (serveStaticAssets) {
    if (!staticDistPath) {
      throw new Error("A staticDistPath is required when serveStaticAssets is enabled.");
    }

    app.use(
      express.static(staticDistPath, {
        index: false,
        etag: true,
        maxAge: env.IS_PRODUCTION ? "1h" : 0,
      }),
    );

    app.get("*", (req, res, next) => {
      if (req.path === "/health" || req.path.startsWith("/api/")) {
        next();
        return;
      }

      res.sendFile(path.join(staticDistPath, "index.html"), (error) => {
        if (error) {
          next(error);
        }
      });
    });
  }

  app.use(errorHandler);

  return app;
};
