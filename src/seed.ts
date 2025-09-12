import { prisma } from "./utils/prismaClient";

async function main() {
    await prisma.telemetry.deleteMany();
    await prisma.subscription.deleteMany();
    await prisma.relayLog.deleteMany();
    await prisma.device.deleteMany();
    await prisma.client.deleteMany();
    
    const device = await prisma.device.create({
        data: {
            id: "device1",
            name: "Device 1",
            status: "active"
        }
    });

    const client = await prisma.client.create({
        data: {
            id: "client1",
            name: "Client 1",
            apiKey: "client_key_abc",
        }
    });

    console.log("Seeded data:");
    console.log({ device, client });
}


main().catch((e) => {
    console.error(e);
    process.exit(1);
}).finally(async () => {
    await prisma.$disconnect();
});