import { Router } from "express";
import { subscribe } from "../controllers/billingController";
import { apiKeyAuth } from "../middlewares/apiKeyAuth";

const router = Router();
router.use(apiKeyAuth)
router.post("/subscribe",  subscribe);

export default router;
