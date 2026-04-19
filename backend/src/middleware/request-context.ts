import { randomUUID } from "crypto";
import type { RequestHandler } from "express";

export const attachRequestContext: RequestHandler = (req, res, next) => {
  const incomingRequestId = req.get("x-request-id")?.trim();
  const requestId =
    incomingRequestId && incomingRequestId.length <= 120
      ? incomingRequestId
      : randomUUID();

  res.locals.requestId = requestId;
  res.locals.requestStartedAt = Date.now();
  res.setHeader("X-Request-Id", requestId);

  next();
};
