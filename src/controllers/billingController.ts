import { Request, Response } from "express";
import { prisma } from "../utils/prismaClient";
import { asyncHandler } from "../utils/asyncHandler";

const processPayment = async (amount: number): Promise<boolean> => {
    return Math.random() > 0.1
}


const subscribe = asyncHandler(async (req: Request, res: Response) => {
    const { deviceId, typeId, provider } = req.body;
    if (!deviceId || !typeId || !provider) {
        return res.status(400).json({ message: "Missing required fields" });
    }
    
    const device = await prisma.device.findUnique({
        where: { id: deviceId }
    });
    
    if (!device || device.status !== "active") {
        return res.status(400).json({ message: "Device not found or inactive" });
    }
    
    const amount = typeId === "premium" ? 499 : 299;
    const paymentSuccess = await processPayment(amount);

    if(!paymentSuccess) {
        return res.status(402).json({ message: "Payment failed" });
    }
    const startDate = new Date();
    const endDate = new Date();
    endDate.setMonth(endDate.getMonth() + 1);
    const subscription = await prisma.subscription.create({
        data: {
            deviceId,
            typeId,
            provider,
            status: "active",
            startDate,
            endDate
        }
    });

    return res.status(201).json({ message: "Subscription created", subscription });
});

export { subscribe };