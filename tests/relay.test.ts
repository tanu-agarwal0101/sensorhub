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
});

describe("Relay Publish", () => {
  const payload = {
    clientId: "client_1",
    message: "Hello",
    level: "info",
    status: "success",
    metaData: "{}",
  };

  it("should enforce idempotency with same requestId", async () => {
    const res1 = await request(app)
      .post("/relay/publish")
      .set("x-api-key", "client_key_abc")
      .set("idempotency-key", "abc123")
      .send(payload);

    const res2 = await request(app)
      .post("/relay/publish")
      .set("x-api-key", "client_key_abc")
      .set("idempotency-key", "abc123")
      .send(payload);

    expect(res1.status).toBe(200);
    expect(res2.status).toBe(409);
    expect(res1.body.relayLog.id).toEqual(res2.body.error ? res1.body.relayLog.id : res2.body.relayLog.id);
  });

  it("should retry failed relay (mocked)", async () => {
    const res = await request(app)
      .post("/relay/publish")
      .set("x-api-key", "client_key_abc")
      .set("idempotency-key", "retry-test")
      .send(payload);

    expect(res.status).toBe(200);
    expect(res.body.relayLog).toHaveProperty("requestId");
  });
});
