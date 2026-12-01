# Infobell Application - Agent Context

## Project Structure

- `client/` - Vite + React + TypeScript frontend
- `server/` - Express + Apollo GraphQL + TypeORM backend
- `docker-compose.yml` - local PostgreSQL
- No root workspace; run npm commands inside `client/` or `server/`

## Frontend

- React 19, TypeScript, Vite 6, MUI 7, Apollo Client 3, React Router 7
- Entry: `client/src/main.tsx`
- Routes: `client/src/App.tsx`
- GraphQL operations: `client/src/graphql/operations.ts`
- Apollo uses `/graphql` with `credentials: "include"`
- Vite proxies `/graphql` and `/uploads` to `http://localhost:5000`
- Vite dev server runs on port `5180` (not the default 5173)
- Client is ESM (`"type": "module"`); server is CommonJS
- No GraphQL code generation
- Styling uses MUI and CSS Modules

## Backend

- Node.js, TypeScript, Express 5, Apollo Server 5, TypeGraphQL 2 RC, TypeORM, Zod
- Entry: `server/src/index.ts`; it imports `reflect-metadata` first, connects the DB, then calls `createApp()` - keep this order
- GraphQL schema: `server/src/graphql/schema.ts`
- Resolvers: `server/src/graphql/resolvers/index.ts` (register new resolvers here)
- Business logic is handled through services
- Input validation uses Zod inside services (`parseInput()`); `buildSchema` runs with `validate: false`, so any new input must be validated in its service or it is not validated at all
- Do not move business logic directly into resolvers unless required
- Stable error codes live in `server/src/utils/errors.ts`; internal errors are masked to clients

## Authentication

- Authentication uses an httpOnly JWT cookie named `infobell_token`
- `server/src/graphql/context.ts` reads the cookie
- `server/src/graphql/auth-checker.ts` handles authorization
- Use `@Authorized()` to protect operations; `authChecker` allows any signed-in user. No resolver uses it yet (`me` reads `ctx.user` directly)
- Frontend sends cookies using `credentials: "include"`

## Database

- PostgreSQL with TypeORM
- DataSource: `server/src/database/data-source.ts`
- `synchronize: false`
- `migrationsRun: false`
- Database changes must use migrations
- Migrations: `server/src/database/migrations/`
- `docker-compose.yml` Postgres uses user/password `infobell`/`infobell`, but `.env.example` uses the `postgres` user - align `DATABASE_URL` (or set `PG_ADMIN_URL` for `db:create`)
- `npm run db:seed` TRUNCATEs the catalog tables (`categories`, `products`, `product_pages`, `product_items`, `brands`); users and contact messages are untouched

### Migration commands (run in `server/`)

```bash
npm run migration:generate -- src/database/migrations/AddSomething
npm run migration:create -- src/database/migrations/AddSomething
npm run db:migrate
npm run db:migrate:revert
npm run migration:show
```

## Environment

- Loaded from `server/.env` via `server/src/config/env.ts`
- Required: `DATABASE_URL`, `JWT_SECRET` (server throws on startup if missing)
- Optional: `PORT`, `NODE_ENV`, `DB_LOGGING`, `JWT_EXPIRES_IN`, `CLIENT_ORIGIN`, `PG_ADMIN_URL`
- `CLIENT_ORIGIN` falls back to `http://localhost:5173`, but Vite runs on `5180` - set `CLIENT_ORIGIN=http://localhost:5180` or CORS/cookies break

## API

- GraphQL: `http://localhost:5000/graphql`
- Uploads: `/uploads`
- Health check: `/health`
- Main operations include:
  - `me`
  - `categories`
  - `productPage(slug)`
  - `brands(section)`
  - `signup`
  - `login`
  - `logout`
  - `submitContact`

## Development

### Backend

```bash
cd server
npm run dev
```

### Frontend

```bash
cd client
npm run dev
```

### Database

```bash
docker compose up -d
cd server
npm run db:create
npm run db:setup
```

## Verification

### Frontend

```bash
cd client
npm run typecheck
npm run build
```

### Backend

```bash
cd server
npm run typecheck
npm run build
```

## Important Notes

- Do not create a root npm workspace.
- Do not introduce GraphQL code generation unless explicitly required.
- Do not use TypeORM `synchronize` for schema changes.
- Check existing frontend and backend usage before changing GraphQL operations.
- The backend serves `client/dist` when it exists, so stale frontend builds can cause confusion.
- Never expose or commit `server/.env`.
- `opencode.json` contains the OpenCode configuration and should not be treated as application runtime configuration.
- No test, lint, or format scripts are currently configured.
