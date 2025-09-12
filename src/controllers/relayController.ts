import { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler";
import { prisma } from "../utils/prismaClient";
import { v4 as uuidv4 } from "uuid";

const createRelayLog = asyncHandler(async (req: Request, res: Response) => {
    const { clientId, message, level, status, metaData } = req.body;
    if (!clientId || !message || !level || !status || !metaData) {
        return res.status(400).json({ error: "All fields are required" });
    }
    
    const relayLog = await prisma.relayLog.create({
        data: {
            clientId, message, level, status, metaData,
            requestId: uuidv4()
        }
    });

    return res.status(201).json({ message: "Relay log created", relayLog });
});


const getRelayLogs = asyncHandler(async (req: Request, res: Response) => {
    const { clientId } = req.params;
    const logs = await prisma.relayLog.findMany({
        where: { clientId },
        orderBy: { timestamp: 'desc' }
    });
    return res.status(200).json(logs);
});

export { createRelayLog, getRelayLogs };