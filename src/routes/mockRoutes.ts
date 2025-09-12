import { Router } from "express";
import { mockPayCharge, mockRelayReceive } from "../controllers/mockController";

const router = Router();

router.post("/mock-pay/charge", mockPayCharge);
router.post("/mock-relay/receive", mockRelayReceive);

export default router;
