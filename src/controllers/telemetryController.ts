import { Request, Response, NextFunction } from "express";

import {prisma} from "../utils/prismaClient";
import { asyncHandler } from "../utils/asyncHandler";


interface TelemetryBody {
  deviceId: string;
  metric: string;
  value: number | string;
  status: string;
  timestamp: string; 
  eventId: string;
  data?: Record<string, any>;
}

const pingTelemetry = asyncHandler(
    async (req: Request, res: Response, next: NextFunction) => {
        const { deviceId, metric, value, status, timestamp, eventId } = req.body as TelemetryBody;
        if (!deviceId || !metric || value === undefined || !status || !timestamp || !eventId) {
            return res.status(400).send({ error: "Missing required fields" });
        }

        const existingTelemetry = await prisma.telemetry.findUnique({
            where: { eventId }
        });

        if (existingTelemetry) {
            return res.status(409).send({ error: "Telemetry with this eventId already exists" });
        }
        const device = await prisma.device.findUnique({
            where: { id: deviceId }
        });
        if(!device || device.status !== "active"){
            return res.status(404).send({ error: "Device not found" });
        }
        const telemetry = await prisma.telemetry.create({
          data: {
            deviceId,
            metric,
            value: typeof value === "string" ? parseFloat(value) : value,
            status,
            eventId,
            timestamp: new Date(timestamp),
            data: {},
          },
        });

        await prisma.device.update({
            where: { id: deviceId },
            data: {}
        });
        res.status(201).json({ message: "Telemetry recorded", telemetry });
    }
);


export { pingTelemetry };