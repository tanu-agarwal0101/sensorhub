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

describe("Billing Subscribe", () => {
  it("should create a subscription", async () => {
    const res = await request(app)
      .post("/billing/subscribe")
      .set("x-api-key", "client_key_abc")
      .send({
        deviceId: "dev_1",
        typeId: "premium",
        provider: "stripe",
      });

    expect(res.status).toBe(201);
    expect(res.body.subscription).toHaveProperty("id");
    expect(res.body.subscription.deviceId).toBe("dev_1");
  });

  it("should fail for inactive device", async () => {
    const res = await request(app)
      .post("/billing/subscribe")
      .set("x-api-key", "client_key_abc")
      .send({
        deviceId: "inactive_dev",
        typeId: "premium",
        provider: "stripe",
      });

    expect(res.status).toBe(400);
    expect(res.body.message).toBeTruthy();
  });
});
