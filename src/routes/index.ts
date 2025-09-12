import { Router } from "express";
import telemetryRoutes from "./telemetryRoutes";
import billingRoutes from "./billingRoutes";

const router = Router()

router.use("/", telemetryRoutes);
router.use("/", billingRoutes);

export {
    telemetryRoutes, billingRoutes
};