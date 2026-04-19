import type { Request, RequestHandler } from "express";

interface RateLimitEntry {
  count: number;
  resetAt: number;
}

interface RateLimitOptions {
  windowMs: number;
  max: number;
  message: string;
  keyGenerator?: (request: Request) => string;
  skip?: (request: Request) => boolean;
}

const pruneExpiredEntries = (
  store: Map<string, RateLimitEntry>,
  now: number,
): void => {
  for (const [key, entry] of store.entries()) {
    if (entry.resetAt <= now) {
      store.delete(key);
    }
  }
};

export const createRateLimit = ({
  windowMs,
  max,
  message,
  keyGenerator = (request) => request.ip ?? "unknown",
  skip,
}: RateLimitOptions): RequestHandler => {
  const store = new Map<string, RateLimitEntry>();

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
        resetAt,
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
      new Date(currentEntry.resetAt).toISOString(),
    );

    if (currentEntry.count > max) {
      const retryAfterSeconds = Math.max(
        1,
        Math.ceil((currentEntry.resetAt - now) / 1000),
      );

      res.setHeader("Retry-After", String(retryAfterSeconds));
      res.status(429).json({
        message,
        requestId: res.locals.requestId,
      });
      return;
    }

    next();
  };
};
