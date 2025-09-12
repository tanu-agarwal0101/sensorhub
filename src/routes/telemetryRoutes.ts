import { Router } from "express";
import { pingTelemetry } from "../controllers/telemetryController";
import rateLimit from "../middlewares/rateLimit";


const router = Router()

router.post("/ping", rateLimit, pingTelemetry);


export default router;