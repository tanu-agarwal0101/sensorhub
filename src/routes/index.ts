import { Router } from "express";
import telemetryRoutes from "./telemetryRoutes";

const router = Router()

router.use("/", telemetryRoutes);

export {
    telemetryRoutes
};