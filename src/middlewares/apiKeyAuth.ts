import { Request, Response, NextFunction } from "express";
import { prisma } from "../utils/prismaClient";

export const apiKeyAuth = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const apiKey = req.header("x-api-key");
    if (!apiKey) {
      return res.status(401).send("missing API key");
    }

    const client = await prisma.client.findUnique({
      where: { apiKey }
    })

    if (!client || client.status !== "active") {
      return res.status(401).send("Invalid API key or inactive client");
    }

    (req as any).client = client;
    next();
  } catch (error) {
    console.error("API key authentication error:", error);
    return res.status(500).send("Internal Server Error");
  }
}

