import type { RequestHandler } from "express";

import { getSupabaseConfig } from "../config/supabase";

const buildContentSecurityPolicy = () => {
  const supabase = getSupabaseConfig();
  const connectSources = new Set<string>([
    "'self'",
    "https://*.supabase.co",
    "wss://*.supabase.co",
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
    `connect-src ${Array.from(connectSources).join(" ")}`,
  ].join("; ");
};

export const setSecurityHeaders: RequestHandler = (req, res, next) => {
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("X-DNS-Prefetch-Control", "off");
  res.setHeader("X-Permitted-Cross-Domain-Policies", "none");
  res.setHeader("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
  res.setHeader("Cross-Origin-Opener-Policy", "same-origin-allow-popups");
  res.setHeader("Cross-Origin-Resource-Policy", "same-site");
  res.setHeader("Origin-Agent-Cluster", "?1");

  if (process.env.NODE_ENV === "production") {
    res.setHeader("Content-Security-Policy", buildContentSecurityPolicy());

    const forwardedProto = req.get("x-forwarded-proto");
    const isSecureRequest = req.secure || forwardedProto === "https";

    if (isSecureRequest) {
      res.setHeader(
        "Strict-Transport-Security",
        "max-age=31536000; includeSubDomains; preload",
      );
    }
  }

  next();
};
