# SensorHub & Relay Mini Backend

A minimal backend service for ingesting device telemetry, handling subscriptions, and relaying notifications with retries and logs.

---

## **Features**

- Ingest telemetry data with idempotency support (`/telemetry/ping`)
- Manage yearly subscriptions for devices (`/billing/subscribe`)
- Relay notifications to mock provider with retries (`/relay/publish`)
- Rate limiting for endpoints
- Structured error handling
- Health and readiness endpoints (`/health`, `/ready`)
- Request-level logging with `requestId`

---

## **Tech Stack**

- Node.js with Express
- TypeScript
- SQLite (via Prisma ORM)
- Jest for tests

---

## **Setup**

1. Clone the repository:
   ```bash
   git clone <repo_url>
   cd assignment
   ```

2. Install dependencies:
```
npm install
```

Setup environment variables:

Copy .env.example to .env and update values:
```
DATABASE_URL="file:./dev.db"
PORT=3000
```

Run Prisma migrations:
```
npx prisma migrate dev --name init
```

(Optional) Seed database if needed:
```
npx prisma db seed
```
Run

Development (with hot reload):
```
npm run dev
```

Production build:
```
npm run build
npm start
```

Server runs on http://localhost:3000 by default.

Testing

Run all tests:
```
npm test
```

Tests cover:
```
Idempotency for telemetry pings

Retry logic for relay publishes

Subscription expiry and validation
```
Postman / API Testing

Import the provided Postman collection SensorHub.postman_collection.json to test endpoints.

Endpoints include:
```
POST /telemetry/ping

POST /billing/subscribe

POST /relay/publish

GET /health

GET /ready

Notes / Improvements
```

The relay service retries 3 times responses using an exponential backoff.

Rate limiting is implemented in-memory for simplicity; can be replaced with Redis for distributed setup.

Telemetry pings are idempotent based on eventId.

Better logging and metrics can be added for production observability.

Mock endpoints (/mock-pay/charge, /mock-relay/receive) are used for testing purposes.

Any gaps or additional features noticed can be implemented later (e.g., authentication enhancements, more robust subscription handling, or persistent logs).

Environment Variables Example (.env.example)
```
DATABASE_URL="file:./dev.db"
PORT=3000
```

Folder Structure
```
src/
  controllers/        # API route handlers
  routes/             # Express route definitions
  utils/              # Helper functions (asyncHandler, prismaClient, rateLimiter)
  app.ts
  server.ts           # Entry point
  seed.ts
tests/                # Jest test cases
prisma/               # Prisma schema and migrations
.env.example
package.json
tsconfig.json
README.md
```

Author

Tanu Agarwal – BTech CSE, JSS Academy of Technical Education, Noida
