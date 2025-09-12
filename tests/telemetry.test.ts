import request from "supertest";
import app from "../src/app";
import { prisma } from "../src/utils/prismaClient";

beforeAll(async () => {
  await prisma.telemetry.deleteMany({});
  await prisma.relayLog.deleteMany({});
  await prisma.subscription.deleteMany({});
  await prisma.device.deleteMany({});
  await prisma.client.deleteMany({});

  await prisma.client.create({
    data: {
      id: "client_1",
      name: "Test Client",
      apiKey: "client_key_abc",
    },
  });

  await prisma.device.create({
    data: {
      id: "dev_1",
      name: "Active Device",
      status: "active",
    },
  });

  await prisma.device.create({
    data: {
      id: "inactive_dev",
      name: "Inactive Device",
      status: "inactive",
    },
  });
});

describe("Telemetry Ping", () => {
  const payload = {
    deviceId: "dev_1",
    metric: "temperature",
    value: 26.5,
    status: "OK",
    ts: new Date().toISOString(),
    eventId: "evt-1",
  };

  it("should store a telemetry ping", async () => {
    const res = await request(app)
      .post("/telemetry/ping")
      .set("x-api-key", "client_key_abc")
      .send(payload);

    expect(res.status).toBe(201);
    expect(res.body.telemetry).toHaveProperty("id");
  });

  it("should prevent duplicate pings (idempotency)", async () => {
    const uniquePayload = { ...payload, eventId: "evt-unique-1" };
    
    const res1 = await request(app)
      .post("/telemetry/ping")
      .set("x-api-key", "client_key_abc")
      .send(uniquePayload);

    const res2 = await request(app)
      .post("/telemetry/ping")
      .set("x-api-key", "client_key_abc")
      .send(uniquePayload);

    expect(res1.status).toBe(201);
    expect(res2.status).toBe(409);
    expect(res1.body.telemetry.id).toEqual(res2.body.error ? res1.body.telemetry.id : res2.body.telemetry.id);
  });

  it("should reject pings for inactive device", async () => {
    const res = await request(app)
      .post("/telemetry/ping")
      .set("x-api-key", "client_key_abc")
      .send({ ...payload, deviceId: "inactive_dev", eventId: "evt-inactive-1" });

    expect(res.status).toBe(400);
  });
});
