import type { ErrorRequestHandler } from "express";
import { ZodError } from "zod";

const getErrorStatus = (error: unknown): number => {
  if (
    typeof error === "object" &&
    error !== null &&
    "statusCode" in error &&
    typeof error.statusCode === "number"
  ) {
    return error.statusCode;
  }

  if (
    typeof error === "object" &&
    error !== null &&
    "status" in error &&
    typeof error.status === "number"
  ) {
    return error.status;
  }

  return 500;
};

const shouldExposeError = (error: unknown): boolean => {
  if (
    typeof error === "object" &&
    error !== null &&
    "expose" in error &&
    typeof error.expose === "boolean"
  ) {
    return error.expose;
  }

  return process.env.NODE_ENV !== "production";
};

export const errorHandler: ErrorRequestHandler = (error, _req, res, next) => {
  if (res.headersSent) {
    next(error);
    return;
  }

  const statusCode = error instanceof ZodError ? 400 : getErrorStatus(error);
  const exposeError = error instanceof ZodError || shouldExposeError(error);
  const fallbackMessage =
    statusCode >= 500 ? "Internal server error." : "Request failed.";

  const message =
    exposeError && error instanceof Error ? error.message : fallbackMessage;

  res.status(statusCode).json({
    message,
    requestId: res.locals.requestId,
    ...(error instanceof ZodError && {
      details: error.flatten(),
    }),
  });
};
