import { Router } from "express";
import { pingTelemetry } from "../controllers/telemetryController";
import rateLimit from "../middlewares/rateLimit";
import { apiKeyAuth } from "../middlewares/apiKeyAuth";


const router = Router()
router.use(apiKeyAuth)
router.post("/ping", rateLimit, pingTelemetry);


export default router;