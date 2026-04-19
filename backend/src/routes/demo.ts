import { RequestHandler } from "express";
import { DemoResponse } from "@shared/api";

export const handleDemo: RequestHandler = (_req, res) => {
  const response: DemoResponse = {
    message: "Secure Express backend is online.",
  };

  res.status(200).json({
    ...response,
    requestId: res.locals.requestId,
  });
};
