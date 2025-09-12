import { Router } from "express";
import { createRelayLog, getRelayLogs } from "../controllers/relayController";
import { apiKeyAuth } from "../middlewares/apiKeyAuth";
import rateLimit from "../middlewares/rateLimit";

const router = Router();

router.use(apiKeyAuth)
router.post("/publish", rateLimit, createRelayLog);
router.get("/logs/:clientId", getRelayLogs);

export default router;
