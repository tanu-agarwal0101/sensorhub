import { Request, Response, NextFunction } from "express";

const store: Record<string, { count: number; startTime: number }> = {};

const WINDOW_MS = 15 * 60 * 1000;
const MAX_REQUESTS = 100;

const rateLimit = (req: Request, res: Response, next: NextFunction) => {
  const key = req.ip ?? "unknown";
  const currentTime = Date.now();

  if (!store[key] || currentTime - store[key].startTime > WINDOW_MS) {
    store[key] = { count: 1, startTime: currentTime };
    return next();
  }

  if (store[key].count >= MAX_REQUESTS) {
    res.setHeader("Retry-After", Math.ceil(WINDOW_MS / 1000));
    return res.status(429).json({
      error: true,
      message: "Too many requests, try again later.",
      requestId: (req as any).requestId ?? null,
    });
  }

  store[key].count += 1;

  next();
};

export default rateLimit;
