import { z } from "zod";

const emptyStringToUndefined = (value: unknown) => {
  if (typeof value !== "string") {
    return value;
  }

  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : undefined;
};

const csvToArray = (value: unknown) => {
  if (typeof value !== "string") {
    return [];
  }

  return value
    .split(",")
    .map((entry) => entry.trim())
    .filter(Boolean);
};

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  PORT: z.coerce.number().int().min(1).max(65535).default(3000),
  TRUST_PROXY_HOPS: z.coerce.number().int().min(0).max(10).default(0),
  API_BODY_LIMIT: z
    .string()
    .regex(/^\d+\s?(b|kb|mb|gb)$/i, "API_BODY_LIMIT must look like 1mb")
    .default("1mb"),
  ALLOWED_ORIGINS: z.preprocess(csvToArray, z.array(z.string()).default([])),
  VITE_SUPABASE_URL: z.preprocess(
    emptyStringToUndefined,
    z.string().url().optional(),
  ),
  VITE_SUPABASE_ANON_KEY: z.preprocess(
    emptyStringToUndefined,
    z.string().min(1).optional(),
  ),
  SUPABASE_URL: z.preprocess(
    emptyStringToUndefined,
    z.string().url().optional(),
  ),
  SUPABASE_ANON_KEY: z.preprocess(
    emptyStringToUndefined,
    z.string().min(1).optional(),
  ),
  SUPABASE_SERVICE_ROLE_KEY: z.preprocess(
    emptyStringToUndefined,
    z.string().min(1).optional(),
  ),
});

export type AppEnv = z.infer<typeof envSchema> & {
  IS_DEVELOPMENT: boolean;
  IS_PRODUCTION: boolean;
};

let cachedEnv: AppEnv | null = null;

export const getEnv = (): AppEnv => {
  if (cachedEnv) {
    return cachedEnv;
  }

  const parsed = envSchema.safeParse(process.env);

  if (!parsed.success) {
    const fields = parsed.error.issues
      .map((issue) => issue.path.join("."))
      .filter(Boolean)
      .join(", ");

    throw new Error(`Invalid environment configuration: ${fields}`);
  }

  cachedEnv = Object.freeze({
    ...parsed.data,
    IS_DEVELOPMENT: parsed.data.NODE_ENV === "development",
    IS_PRODUCTION: parsed.data.NODE_ENV === "production",
  });

  return cachedEnv;
};
