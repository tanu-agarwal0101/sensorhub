import { Router } from "express";
import { createRelayLog, getRelayLogs } from "../controllers/relayController";

const router = Router();

router.post("/", createRelayLog);
router.get("/:clientId", getRelayLogs);

export default router;
