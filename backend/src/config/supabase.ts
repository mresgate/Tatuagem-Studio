import { getEnv } from "./env";

export interface SupabaseRuntimeConfig {
  url: string | null;
  anonKey: string | null;
  serviceRoleKey: string | null;
  isPublicConfigured: boolean;
  isAdminConfigured: boolean;
}

export const getSupabaseConfig = (): SupabaseRuntimeConfig => {
  const env = getEnv();

  const url = env.SUPABASE_URL ?? env.VITE_SUPABASE_URL ?? null;
  const anonKey = env.SUPABASE_ANON_KEY ?? env.VITE_SUPABASE_ANON_KEY ?? null;
  const serviceRoleKey = env.SUPABASE_SERVICE_ROLE_KEY ?? null;

  return {
    url,
    anonKey,
    serviceRoleKey,
    isPublicConfigured: Boolean(url && anonKey),
    isAdminConfigured: Boolean(url && serviceRoleKey),
  };
};

export const getSupabaseAdminCredentials = () => {
  const config = getSupabaseConfig();

  if (!config.url || !config.serviceRoleKey) {
    throw Object.assign(new Error("Supabase admin credentials are not configured."), {
      statusCode: 500,
      expose: false,
    });
  }

  return {
    url: config.url,
    serviceRoleKey: config.serviceRoleKey,
  };
};
