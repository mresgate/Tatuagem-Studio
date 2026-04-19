import type { RequestHandler } from "express";

import type { HealthResponse } from "@shared/api";

import { getEnv } from "../config/env";
import { getSupabaseConfig } from "../config/supabase";

export const handleHealth: RequestHandler = (_req, res) => {
  const env = getEnv();
  const supabase = getSupabaseConfig();

  const response: HealthResponse = {
    status: "ok",
    environment: env.NODE_ENV,
    timestamp: new Date().toISOString(),
    requestId: res.locals.requestId,
    services: {
      api: true,
      supabasePublicConfigured: supabase.isPublicConfigured,
      supabaseServiceConfigured: supabase.isAdminConfigured,
    },
  };

  res.status(200).json(response);
};
