import { Router } from "express";
import { subscribe } from "../controllers/billingController";

const router = Router();

router.post("/subscribe",  subscribe);

export default router;
