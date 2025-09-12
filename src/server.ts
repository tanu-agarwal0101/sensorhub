import express, { Request, Response, NextFunction }  from "express";
import cors from "cors";
import { telemetryRoutes, billingRoutes, mockRoutes, relayRoutes } from "./routes/index";
import { requestId } from "./middlewares/requestId";
import { errorHandler } from "./middlewares/errorHandler";


const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(requestId);
app.use(errorHandler);
app.get("/", (_req: Request, res: Response) => {
  res.send("Hello, World!");
});

app.get("/health", (_req: Request, res: Response) => {
  res.status(200).send({"status": "OK"});
});

app.get("/ready", (_req: Request, res: Response) => {
  res.status(200).send({"status": "READY"});
});


app.use("/telemetry", telemetryRoutes)
app.use("/billing", billingRoutes)
app.use("/relay", relayRoutes)
app.use("/mock", mockRoutes)

app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error(err.stack);
  res.status(500).send({error: "Something broke!"});
});


app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});