import { Request, Response, NextFunction } from "express";

export function errorHandler(
  err: any,
  req: Request,
  res: Response,
  _next: NextFunction
) {
  console.error({
    requestId: (req as any).requestId,
    message: err.message,
    stack: err.stack,
  });

  const status = err.statusCode || 500;

  res.status(status).json({
    error: true,
    message: status === 500 ? "Internal Server Error" : err.message,
    requestId: (req as any).requestId ?? null,
  });
}
