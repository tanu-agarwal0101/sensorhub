import { Router } from "express";
import { createRelayLog, getRelayLogs } from "../controllers/relayController";
import { apiKeyAuth } from "../middlewares/apiKeyAuth";

const router = Router();

router.use(apiKeyAuth)
router.post("/", createRelayLog);
router.get("/:clientId", getRelayLogs);

export default router;
