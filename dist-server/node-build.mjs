import path from "path";
import { z, ZodError } from "zod";
import cors from "cors";
import express from "express";
import { randomUUID } from "crypto";
const emptyStringToUndefined = (value) => {
  if (typeof value !== "string") {
    return value;
  }
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : void 0;
};
const csvToArray = (value) => {
  if (typeof value !== "string") {
    return [];
  }
  return value.split(",").map((entry) => entry.trim()).filter(Boolean);
};
const envSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  PORT: z.coerce.number().int().min(1).max(65535).default(3e3),
  TRUST_PROXY_HOPS: z.coerce.number().int().min(0).max(10).default(0),
  API_BODY_LIMIT: z.string().regex(/^\d+\s?(b|kb|mb|gb)$/i, "API_BODY_LIMIT must look like 1mb").default("1mb"),
  ALLOWED_ORIGINS: z.preprocess(csvToArray, z.array(z.string()).default([])),
  VITE_SUPABASE_URL: z.preprocess(
    emptyStringToUndefined,
    z.string().url().optional()
  ),
  VITE_SUPABASE_ANON_KEY: z.preprocess(
    emptyStringToUndefined,
    z.string().min(1).optional()
  ),
  SUPABASE_URL: z.preprocess(
    emptyStringToUndefined,
    z.string().url().optional()
  ),
  SUPABASE_ANON_KEY: z.preprocess(
    emptyStringToUndefined,
    z.string().min(1).optional()
  ),
  SUPABASE_SERVICE_ROLE_KEY: z.preprocess(
    emptyStringToUndefined,
    z.string().min(1).optional()
  )
});
let cachedEnv = null;
const getEnv = () => {
  if (cachedEnv) {
    return cachedEnv;
  }
  const parsed = envSchema.safeParse(process.env);
  if (!parsed.success) {
    const fields = parsed.error.issues.map((issue) => issue.path.join(".")).filter(Boolean).join(", ");
    throw new Error(`Invalid environment configuration: ${fields}`);
  }
  cachedEnv = Object.freeze({
    ...parsed.data,
    IS_DEVELOPMENT: parsed.data.NODE_ENV === "development",
    IS_PRODUCTION: parsed.data.NODE_ENV === "production"
  });
  return cachedEnv;
};
const getErrorStatus = (error) => {
  if (typeof error === "object" && error !== null && "statusCode" in error && typeof error.statusCode === "number") {
    return error.statusCode;
  }
  if (typeof error === "object" && error !== null && "status" in error && typeof error.status === "number") {
    return error.status;
  }
  return 500;
};
const shouldExposeError = (error) => {
  if (typeof error === "object" && error !== null && "expose" in error && typeof error.expose === "boolean") {
    return error.expose;
  }
  return false;
};
const errorHandler = (error, _req, res, next) => {
  if (res.headersSent) {
    next(error);
    return;
  }
  const statusCode = error instanceof ZodError ? 400 : getErrorStatus(error);
  const exposeError = error instanceof ZodError || shouldExposeError(error);
  const fallbackMessage = statusCode >= 500 ? "Internal server error." : "Request failed.";
  const message = exposeError && error instanceof Error ? error.message : fallbackMessage;
  res.status(statusCode).json({
    message,
    requestId: res.locals.requestId,
    ...error instanceof ZodError && {
      details: error.flatten()
    }
  });
};
const attachRequestContext = (req, res, next) => {
  const incomingRequestId = req.get("x-request-id")?.trim();
  const requestId = incomingRequestId && incomingRequestId.length <= 120 ? incomingRequestId : randomUUID();
  res.locals.requestId = requestId;
  res.locals.requestStartedAt = Date.now();
  res.setHeader("X-Request-Id", requestId);
  next();
};
const pruneExpiredEntries = (store, now) => {
  for (const [key, entry] of store.entries()) {
    if (entry.resetAt <= now) {
      store.delete(key);
    }
  }
};
const createRateLimit = ({
  windowMs,
  max,
  message,
  keyGenerator = (request) => request.ip ?? "unknown",
  skip
}) => {
  const store = /* @__PURE__ */ new Map();
  return (req, res, next) => {
    if (skip?.(req)) {
      next();
      return;
    }
    const now = Date.now();
    if (store.size > max * 20) {
      pruneExpiredEntries(store, now);
    }
    const key = keyGenerator(req);
    const currentEntry = store.get(key);
    if (!currentEntry || currentEntry.resetAt <= now) {
      const resetAt = now + windowMs;
      store.set(key, {
        count: 1,
        resetAt
      });
      res.setHeader("X-RateLimit-Limit", String(max));
      res.setHeader("X-RateLimit-Remaining", String(max - 1));
      res.setHeader("X-RateLimit-Reset", new Date(resetAt).toISOString());
      next();
      return;
    }
    currentEntry.count += 1;
    const remaining = Math.max(max - currentEntry.count, 0);
    res.setHeader("X-RateLimit-Limit", String(max));
    res.setHeader("X-RateLimit-Remaining", String(remaining));
    res.setHeader(
      "X-RateLimit-Reset",
      new Date(currentEntry.resetAt).toISOString()
    );
    if (currentEntry.count > max) {
      const retryAfterSeconds = Math.max(
        1,
        Math.ceil((currentEntry.resetAt - now) / 1e3)
      );
      res.setHeader("Retry-After", String(retryAfterSeconds));
      res.status(429).json({
        message,
        requestId: res.locals.requestId
      });
      return;
    }
    next();
  };
};
const getSupabaseConfig = () => {
  const env2 = getEnv();
  const url = env2.SUPABASE_URL ?? env2.VITE_SUPABASE_URL ?? null;
  const anonKey = env2.SUPABASE_ANON_KEY ?? env2.VITE_SUPABASE_ANON_KEY ?? null;
  const serviceRoleKey = env2.SUPABASE_SERVICE_ROLE_KEY ?? null;
  return {
    url,
    anonKey,
    serviceRoleKey,
    isPublicConfigured: Boolean(url && anonKey),
    isAdminConfigured: Boolean(url && serviceRoleKey)
  };
};
const buildContentSecurityPolicy = () => {
  const supabase = getSupabaseConfig();
  const connectSources = /* @__PURE__ */ new Set([
    "'self'",
    "https://*.supabase.co",
    "wss://*.supabase.co"
  ]);
  if (supabase.url) {
    connectSources.add(supabase.url);
  }
  return [
    "default-src 'self'",
    "base-uri 'self'",
    "frame-ancestors 'none'",
    "form-action 'self'",
    "object-src 'none'",
    "script-src 'self'",
    "img-src 'self' data: blob: https:",
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "font-src 'self' data: https://fonts.gstatic.com",
    `connect-src ${Array.from(connectSources).join(" ")}`
  ].join("; ");
};
const setSecurityHeaders = (req, res, next) => {
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("X-DNS-Prefetch-Control", "off");
  res.setHeader("X-Permitted-Cross-Domain-Policies", "none");
  res.setHeader("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
  res.setHeader("Cross-Origin-Opener-Policy", "same-origin-allow-popups");
  res.setHeader("Cross-Origin-Resource-Policy", "same-site");
  res.setHeader("Origin-Agent-Cluster", "?1");
  {
    res.setHeader("Content-Security-Policy", buildContentSecurityPolicy());
    const forwardedProto = req.get("x-forwarded-proto");
    const isSecureRequest = req.secure || forwardedProto === "https";
    if (isSecureRequest) {
      res.setHeader(
        "Strict-Transport-Security",
        "max-age=31536000; includeSubDomains; preload"
      );
    }
  }
  next();
};
const handleDemo = (_req, res) => {
  const response = {
    message: "Secure Express backend is online."
  };
  res.status(200).json({
    ...response,
    requestId: res.locals.requestId
  });
};
const handleHealth = (_req, res) => {
  const env2 = getEnv();
  const supabase = getSupabaseConfig();
  const response = {
    status: "ok",
    environment: env2.NODE_ENV,
    timestamp: (/* @__PURE__ */ new Date()).toISOString(),
    requestId: res.locals.requestId,
    services: {
      api: true,
      supabasePublicConfigured: supabase.isPublicConfigured,
      supabaseServiceConfigured: supabase.isAdminConfigured
    }
  };
  res.status(200).json(response);
};
const createCorsError = (origin) => Object.assign(new Error(`Origin ${origin ?? "unknown"} is not allowed.`), {
  statusCode: 403,
  expose: true
});
const createCorsOptions = (env2) => ({
  origin(origin, callback) {
    if (!origin) {
      callback(null, true);
      return;
    }
    if (env2.ALLOWED_ORIGINS.includes(origin)) {
      callback(null, true);
      return;
    }
    callback(createCorsError(origin));
  },
  credentials: false,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Authorization", "Content-Type", "X-Request-Id"],
  exposedHeaders: ["X-Request-Id"],
  maxAge: 86400
});
const createServer = ({
  serveStaticAssets = false,
  staticDistPath
} = {}) => {
  const env2 = getEnv();
  const app2 = express();
  const corsOptions = createCorsOptions(env2);
  app2.disable("x-powered-by");
  app2.set("trust proxy", env2.TRUST_PROXY_HOPS);
  app2.use(attachRequestContext);
  app2.use(setSecurityHeaders);
  app2.use(express.json({ limit: env2.API_BODY_LIMIT, strict: true }));
  app2.use(express.urlencoded({ extended: false, limit: env2.API_BODY_LIMIT }));
  app2.get("/health", handleHealth);
  app2.options("/api/*", cors(corsOptions));
  const apiRouter = express.Router();
  apiRouter.use(cors(corsOptions));
  apiRouter.use(
    createRateLimit({
      windowMs: 15 * 60 * 1e3,
      max: env2.IS_PRODUCTION ? 200 : 1e3,
      message: "Too many API requests. Please try again later."
    })
  );
  apiRouter.use((_req, res, next) => {
    res.setHeader("Cache-Control", "no-store");
    next();
  });
  apiRouter.get("/ping", (_req, res) => {
    res.status(200).json({
      message: "Tattoo Studio backend is ready.",
      requestId: res.locals.requestId
    });
  });
  apiRouter.get("/health", handleHealth);
  apiRouter.get("/demo", handleDemo);
  apiRouter.use((req, res) => {
    res.status(404).json({
      message: `API route ${req.originalUrl} was not found.`,
      requestId: res.locals.requestId
    });
  });
  app2.use("/api", apiRouter);
  if (serveStaticAssets) {
    if (!staticDistPath) {
      throw new Error("A staticDistPath is required when serveStaticAssets is enabled.");
    }
    app2.use(
      express.static(staticDistPath, {
        index: false,
        etag: true,
        maxAge: env2.IS_PRODUCTION ? "1h" : 0
      })
    );
    app2.get("*", (req, res, next) => {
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
  app2.use(errorHandler);
  return app2;
};
const env = getEnv();
const distPath = path.join(import.meta.dirname, "../dist");
const app = createServer({
  serveStaticAssets: true,
  staticDistPath: distPath
});
const server = app.listen(env.PORT, () => {
  console.log(`Server listening on http://localhost:${env.PORT}`);
  console.log(`API health endpoint: http://localhost:${env.PORT}/api/health`);
});
const shutdown = (signal) => {
  console.log(`Received ${signal}. Shutting down gracefully.`);
  server.close(() => {
    process.exit(0);
  });
};
process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("SIGINT", () => shutdown("SIGINT"));
//# sourceMappingURL=node-build.mjs.map
