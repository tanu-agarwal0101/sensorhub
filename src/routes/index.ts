import { Router } from "express";
import telemetryRoutes from "./telemetryRoutes";
import billingRoutes from "./billingRoutes";
import relayRoutes from "./relayRoutes";
import { mockPayCharge, mockRelayReceive } from "../controllers/mockController";
import mockRoutes from "./mockRoutes";

const router = Router()

router.use("/", telemetryRoutes);
router.use("/", billingRoutes);
router.use("/", relayRoutes);
router.use("/", mockRoutes)


export {
    telemetryRoutes, billingRoutes, relayRoutes, mockRoutes
};