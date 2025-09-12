import { Router } from "express";
import telemetryRoutes from "./telemetryRoutes";
import billingRoutes from "./billingRoutes";
import relayRoutes from "./relayRoutes";

const router = Router()

router.use("/", telemetryRoutes);
router.use("/", billingRoutes);
router.use("/relay", relayRoutes);

export {
    telemetryRoutes, billingRoutes, relayRoutes
};