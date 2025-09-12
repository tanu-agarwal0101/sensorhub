import { Router } from "express";
import rateLimit from "../middlewares/rateLimit";
import { subscribe } from "../controllers/billingController";

const router = Router();

router.post("/subscribe", rateLimit, subscribe);

export default router;
