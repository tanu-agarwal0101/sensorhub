import { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler";


const mockPayCharge = asyncHandler(async (req: Request, res: Response) => {
  const failureRate = Number(process.env.MOCK_PAY_FAILURE_RATE ?? 30); 
  const shouldFail = Math.random() * 100 < failureRate;

  if (shouldFail) {
    return res.status(500).json({ error: "Mock payment provider failure" });
  }

  return res.json({ ok: true, ref: `pay_${Date.now()}` });
});


const mockRelayReceive = asyncHandler(async (req: Request, res: Response) => {
  const fail = Math.random() < 0.3; // 30% chance fail
  if (fail) {
    return res.status(500).json({ error: "Mock relay unavailable" });
  }
  return res.json({ ok: true, receivedAt: new Date().toISOString() });
});

export { mockPayCharge, mockRelayReceive };
