# Infobell System & Services — React + GraphQL + PostgreSQL

A port of the original Next.js/Tailwind site (`../infobell-website`) to:

- **client/**: Vite + React 19 + TypeScript + Material UI. Styling uses MUI components plus per-component CSS Modules (`import styles from './Header.module.css'`). Colors, fonts, spacing, shadows and animations are copied from the original's compiled Tailwind CSS. Screenshot diffs against the original match on every route at desktop and mobile widths.
- **server/**: Node + Express 5 + Apollo Server 5 + TypeGraphQL (code-first GraphQL) + TypeORM + PostgreSQL (TypeScript). Passwords are hashed with bcrypt. Sessions are JWTs stored in an httpOnly cookie. All images live in `server/uploads` and are served from `/uploads`. Products, categories, brands, users and contact messages live in Postgres.

## Prerequisites

- Node.js 20+
- PostgreSQL 14+ (local install, or `docker compose up -d`)

## 1. Database + API server

```bash
cd server
npm install
# .env holds the DB credentials and JWT secret (see .env.example):
#   DATABASE_URL=postgres://postgres:<password>@localhost:5432/infobell
npm run db:create      # creates the "infobell" database if it doesn't exist
npm run db:setup       # runs TypeORM migrations + loads the product/brand catalogue
npm run dev            # http://localhost:5000/graphql
```

### Server layout

```
server/src/
  index.ts                  entry point: connect DB, start HTTP, graceful shutdown
  app.ts                    Express app, middleware, Apollo Server
  config/env.ts             environment variables
  database/
    data-source.ts          TypeORM DataSource: the DB connection lives here only
    migrations/             schema migrations (the only way the schema changes)
    seeds/                  catalogue seed script + data
    scripts/                create-database, run/revert migrations
  entities/                 TypeORM entities (also GraphQL object types)
  graphql/
    schema.ts               builds the schema from the resolver classes
    context.ts              per-request context (signed-in user)
    auth-checker.ts         backs @Authorized()
    resolvers/              Auth, User, Catalog, Contact resolvers
    types/                  input types, payloads, enums
  services/                 business logic + data access (repositories)
  validators/               zod input schemas
  auth/                     JWT cookie + bcrypt helpers
  utils/                    errors, validation, column transformers
```

### Database scripts

| Script | What it does |
|---|---|
| `npm run db:create` | Creates the database/role from `DATABASE_URL` |
| `npm run db:migrate` | Applies pending migrations |
| `npm run db:migrate:revert` | Reverts the last migration |
| `npm run db:seed` | Replaces catalogue data (never touches users/contact messages) |
| `npm run migration:generate -- src/database/migrations/AddSomething` | Generates a migration from entity changes |
| `npm run migration:create -- src/database/migrations/AddSomething` | Creates an empty migration |
| `npm run migration:show` | Lists applied/pending migrations |

Set `DB_LOGGING=true` in `.env` to log every SQL query.

## 2. Frontend

```bash
cd client
npm install
npm run dev            # http://localhost:5180 (proxies /graphql and /uploads to :5000)
```

## Production

```bash
cd client && npm run build      # outputs client/dist
cd ../server && npm run build && NODE_ENV=production npm start
```

When `client/dist` exists, the server also serves the built app on port 5000 (one origin).

## GraphQL API (`/graphql`)

| Operation | Description |
|---|---|
| `query me` | Current signed-in user, or `null` |
| `query categories` | Offering categories with their products |
| `query productPage(slug)` | Product listing page (unknown slugs fall back to a generated page, as before) |
| `query brands(section: service \| trusted)` | Logos for "Brands We Service" / "Trusted by Leaders" |
| `mutation signup(input)` | Creates a user (bcrypt hash) and sets the JWT cookie. Returns `EMAIL_EXISTS` for duplicates |
| `mutation login(email, password)` | Verifies the password and sets the JWT cookie. Returns `INVALID_CREDENTIALS` on failure |
| `mutation logout` | Clears the cookie |
| `mutation submitContact(input)` | Stores a contact-form message in `contact_messages` |

## Notes on visual parity

The original rendered some Tailwind classes that were never defined (`text-infobell-blue`, `bg-infobell-yellow`, `from-brand-blue`, `to-brand-yellow`, `hover:text-brand-blue`). As a result:

- the About/Management headings use the default text color, and their yellow divider bars are invisible
- the header's active-tab underline and the logged-in avatar circle are transparent
- nav links don't change color on hover

This port reproduces those results exactly so the two sites look the same. Each spot is commented in the matching `.module.css` file in case you want to fix them.
