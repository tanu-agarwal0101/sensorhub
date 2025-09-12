import { Request, Response, NextFunction } from "express";

const CLIENT_API_KEYS = new Set([
  "api-key-1",
  "api-key-2",
]);


export function apiKeyAuth(req: Request, res: Response, next: NextFunction) {
  const apiKey = req.header("x-api-key");
  if (!apiKey || !CLIENT_API_KEYS.has(apiKey)) {
    return res.status(401).send("Invalid or missing API key");
  }
  next();
}