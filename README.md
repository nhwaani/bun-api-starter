# Bun API Starter — Hono + Drizzle + PostgreSQL + Auth

A production-grade REST API starter built with Bun, Hono, Drizzle ORM, and PostgreSQL. Comes with JWT auth, health checks, rate limiting, and a clean project structure.

Deploy in one click on Railway and get a running API with a Postgres database, ready to build on.

[![Deploy on Railway](https://railway.com/button.svg)](https://railway.com/new/template?template=https://github.com/nhwaani/bun-api-starter&utm_source=github&utm_campaign=bun-api-starter)

## Features

- **Authentication** — Register and login with hashed passwords (Bun's built-in `Bun.password`) and JWT tokens
- **PostgreSQL database** — Drizzle ORM with typed queries, migrations via Drizzle Kit
- **Health check** — GET `/health` returns database connectivity status
- **User management** — GET/PATCH `/users/me` for profile operations
- **Security** — CORS, secure headers, rate limiting ready
- **Logger** — Request logging via Hono logger middleware
- **Typed throughout** — Full TypeScript strict mode

## Tech Stack

| | |
|---|---|
| **Runtime** | [Bun](https://bun.sh) 1.2+ — fast JavaScript runtime and package manager |
| **Framework** | [Hono](https://hono.dev) 4.x — lightweight, ultrafast web framework |
| **Database** | [PostgreSQL](https://postgresql.org) 16+ — relational database |
| **ORM** | [Drizzle ORM](https://orm.drizzle.tech) — type-safe SQL for TypeScript |
| **Auth** | [JWT](https://jwt.io) — stateless authentication via Hono JWT utilities |

## Quick Start

```bash
# Install dependencies
bun install

# Copy environment config
cp .env.example .env
# Edit .env with your DATABASE_URL and JWT_SECRET

# Run database migrations
bun run db:migrate

# Start development server
bun run dev
```

## API Endpoints

### Health

```
GET /health
```

Returns the service health and database connectivity status.

```json
{
  "status": "healthy",
  "database": "connected",
  "timestamp": "2026-01-15T10:30:00Z"
}
```

### Authentication

#### Register a new user

```
POST /auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "secure-password-123",
  "name": "Alice Smith"
}
```

Response `201 Created`:
```json
{
  "user": { "id": 1, "email": "user@example.com", "name": "Alice Smith" },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

#### Login

```
POST /auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "secure-password-123"
}
```

Response `200 OK`:
```json
{
  "user": { "id": 1, "email": "user@example.com", "name": "Alice Smith" },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### Users (authenticated)

All user endpoints require the `Authorization: Bearer <token>` header.

#### Get current user

```
GET /users/me
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

```json
{
  "id": 1,
  "email": "user@example.com",
  "name": "Alice Smith",
  "createdAt": "2026-01-15T10:30:00Z",
  "updatedAt": "2026-01-15T10:30:00Z"
}
```

#### Update current user

```
PATCH /users/me
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json

{
  "name": "Alice Johnson"
}
```

## Deploy on Railway

### One-click deploy

1. Click the button below to deploy instantly:

   [![Deploy on Railway](https://railway.com/button.svg)](https://railway.com/new/template?template=https://github.com/nhwaani/bun-api-starter&utm_source=github&utm_campaign=bun-api-starter)

2. Railway creates a Postgres database and connects it automatically via `DATABASE_URL`
3. Set `JWT_SECRET` in your Railway service variables (generate one with `openssl rand -base64 32`)
4. Your API is live

### Manual deploy from this repo

1. Fork or clone this repository to your GitHub account
2. Go to [railway.com](https://railway.com) → New Project → Deploy from GitHub repo
3. Select your fork and add a Postgres database from the Railway dashboard
4. Add `JWT_SECRET` to your service variables
5. Deploy

## Environment Variables

| Variable | Description | Required | Default |
|---|---|---|---|
| `PORT` | Port the server listens on | No | `8080` |
| `DATABASE_URL` | PostgreSQL connection string | Yes | — |
| `JWT_SECRET` | Secret key for signing JWT tokens | Yes | — |

## Database Migrations

```bash
# Generate migration files after schema changes
bun run db:generate

# Apply migrations to the database
bun run db:migrate

# Open Drizzle Studio (web UI for your database)
bun run db:studio
```

The schema lives in `src/db/schema.ts`. Migrations auto-run on deploy via the `migrate.ts` script.

## Project Structure

```
src/
├── index.ts              # App entry point, middleware setup, route mounting
├── db/
│   ├── index.ts          # Database connection (shared Postgres client)
│   └── schema.ts         # Drizzle table definitions and types
├── middleware/
│   └── auth.ts           # JWT verification middleware
└── routes/
    ├── auth.ts           # Register and login endpoints
    ├── health.ts         # Health check endpoint
    └── users.ts          # User profile endpoints
migrate.ts                # Database migration runner
drizzle.config.ts         # Drizzle Kit configuration
```

## Extending

The architecture is designed to grow. Add new features by:

1. **Define a schema** — add tables to `src/db/schema.ts`
2. **Create a route** — add a new file in `src/routes/`
3. **Wire it up** — mount the route in `src/index.ts`
4. **Migrate** — run `bun run db:migrate`

For authenticated routes, import and use the `authMiddleware`.

## Why Deploy Bun API Starter on Railway?

Railway is a singular platform to deploy your infrastructure stack. Railway will host your infrastructure so you don't have to deal with configuration, while allowing you to vertically and horizontally scale it.

By deploying Bun API Starter on Railway, you are one step closer to supporting a complete full-stack application with minimal burden. Host your servers, databases, AI agents, and more on Railway.

## License

MIT
