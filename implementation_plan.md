# Monorepo Template — NestJS + React + DDD (Revised)

A reusable, production-grade monorepo starter with NestJS API, React + Tailwind/shadcn frontend, DDD-style domain packages, Drizzle ORM, pnpm workspaces, and Turborepo.

---

## Decisions (Locked In)

| Concern | Decision |
|---|---|
| **Target path** | `/Users/ashwin/dev/nestjs-template` |
| **Database ORM** | **Drizzle** + Postgres (ESM-native, lightweight, schema-as-code) |
| **Auth** | **Supabase Auth** by default — swappable via auth adapter pattern |
| **Frontend** | Vite + React 18, Tailwind v4, shadcn/ui |
| **Setup** | Interactive **setup wizard** (`create-nestjs-template` CLI script) |
| **CLI generator** | `pnpm gen:module <name>` — scaffolds a full DDD bounded context |
| **Sample** | `identity` bounded context wired end-to-end (API + frontend + domain) |
| **README** | Comprehensive README with architecture diagram + usage guide |

---

## Final Directory Structure

```
nestjs-template/
├── apps/
│   ├── api/                              # NestJS (Fastify)
│   │   ├── src/
│   │   │   ├── main.ts
│   │   │   ├── app.module.ts
│   │   │   ├── common/
│   │   │   │   ├── guards/
│   │   │   │   │   ├── auth.guard.ts           # Delegates to IAuthAdapter
│   │   │   │   │   └── supabase-auth.guard.ts  # Default implementation
│   │   │   │   ├── interceptors/
│   │   │   │   │   └── logging.interceptor.ts
│   │   │   │   ├── filters/
│   │   │   │   │   └── all-exceptions.filter.ts
│   │   │   │   └── pipes/
│   │   │   │       └── zod-validation.pipe.ts
│   │   │   ├── health/
│   │   │   │   └── health.controller.ts        # GET /health
│   │   │   └── modules/
│   │   │       └── identity/                   # 🔖 Sample bounded context
│   │   │           ├── identity.module.ts
│   │   │           ├── identity.controller.ts  # POST /users, GET /users/:id
│   │   │           └── identity.service.ts     # Delegates to CreateUserUseCase
│   │   ├── nest-cli.json
│   │   ├── tsconfig.json
│   │   └── package.json
│   │
│   └── web/                              # React + Vite + Tailwind v4 + shadcn
│       ├── src/
│       │   ├── main.tsx
│       │   ├── App.tsx
│       │   ├── components/
│       │   │   └── ui/                   # shadcn components
│       │   ├── features/
│       │   │   └── identity/             # 🔖 Sample feature (wired to API)
│       │   │       ├── hooks/use-users.ts
│       │   │       ├── components/
│       │   │       │   ├── user-list.tsx
│       │   │       │   └── create-user-dialog.tsx
│       │   │       └── pages/users-page.tsx
│       │   ├── lib/
│       │   │   ├── api-client.ts         # Typed fetch wrapper
│       │   │   └── query-client.ts       # TanStack Query config
│       │   ├── stores/
│       │   │   └── auth.store.ts         # Zustand auth state
│       │   └── styles/
│       │       └── globals.css           # Tailwind v4 directives + CSS vars
│       ├── index.html
│       ├── vite.config.ts
│       ├── tailwind.config.ts
│       ├── tsconfig.json
│       └── package.json
│
├── packages/
│   ├── domain/                           # 🧠 Pure DDD — zero framework deps
│   │   ├── src/
│   │   │   ├── shared/                   # DDD building blocks
│   │   │   │   ├── entity.base.ts
│   │   │   │   ├── aggregate-root.base.ts
│   │   │   │   ├── value-object.base.ts
│   │   │   │   ├── domain-event.base.ts
│   │   │   │   ├── repository.port.ts
│   │   │   │   ├── use-case.port.ts
│   │   │   │   └── result.ts             # Result<T, E> monad
│   │   │   └── identity/                 # 🔖 Sample bounded context
│   │   │       ├── entities/user.entity.ts
│   │   │       ├── value-objects/email.vo.ts
│   │   │       ├── events/user-created.event.ts
│   │   │       ├── ports/user.repository.port.ts
│   │   │       └── use-cases/create-user.use-case.ts
│   │   ├── tsup.config.ts
│   │   ├── tsconfig.json
│   │   └── package.json
│   │
│   ├── database/                         # Drizzle schema + client + adapters
│   │   ├── src/
│   │   │   ├── index.ts
│   │   │   ├── client.ts                 # Drizzle client (Postgres.js)
│   │   │   ├── database.module.ts        # NestJS @Global() module
│   │   │   ├── schema/
│   │   │   │   └── users.schema.ts       # Drizzle table definitions
│   │   │   ├── migrations/               # Drizzle Kit generated migrations
│   │   │   └── adapters/
│   │   │       └── drizzle-user.repository.ts  # Implements IUserRepository
│   │   ├── drizzle.config.ts
│   │   ├── tsup.config.ts
│   │   ├── tsconfig.json
│   │   └── package.json
│   │
│   ├── shared/                           # Zod schemas + shared types + constants
│   │   ├── src/
│   │   │   ├── index.ts
│   │   │   ├── schemas/
│   │   │   │   └── identity.schemas.ts   # createUserSchema etc.
│   │   │   ├── types/
│   │   │   │   └── api.types.ts          # ApiResponse<T>, PaginatedResponse<T>
│   │   │   └── constants/
│   │   │       └── errors.ts
│   │   ├── tsup.config.ts
│   │   ├── tsconfig.json
│   │   └── package.json
│   │
│   ├── auth/                             # 🔐 Auth adapter — swappable
│   │   ├── src/
│   │   │   ├── index.ts
│   │   │   ├── auth.adapter.port.ts      # IAuthAdapter interface
│   │   │   ├── auth.module.ts            # NestJS module, binds adapter
│   │   │   └── adapters/
│   │   │       ├── supabase.adapter.ts   # Default: Supabase JWT verify
│   │   │       └── jwt.adapter.ts        # Alternative: local JWKS/RS256
│   │   ├── tsup.config.ts
│   │   ├── tsconfig.json
│   │   └── package.json
│   │
│   ├── eslint-config/                    # Shared ESLint rules
│   │   ├── base.js
│   │   ├── nest.js
│   │   ├── react.js
│   │   └── package.json
│   │
│   └── typescript-config/               # Shared tsconfig presets
│       ├── base.json
│       ├── nest.json
│       ├── react.json
│       └── package.json
│
├── tools/
│   └── gen-module/                       # 🛠️ CLI generator
│       ├── index.ts                      # Entry: pnpm gen:module <name>
│       ├── templates/                    # Handlebars/EJS file templates
│       │   ├── entity.hbs
│       │   ├── value-object.hbs
│       │   ├── use-case.hbs
│       │   ├── repository-port.hbs
│       │   ├── nest-module.hbs
│       │   ├── nest-controller.hbs
│       │   ├── nest-service.hbs
│       │   └── react-feature.hbs
│       └── package.json
│
├── scripts/
│   └── setup.ts                          # 🧙 Interactive setup wizard
│
├── turbo.json
├── pnpm-workspace.yaml
├── package.json
├── .prettierrc
├── .gitignore
├── .env.example
├── docker-compose.yml                    # Postgres 16 + Redis 7
└── README.md                             # Full architecture guide
```

---

## Auth Adapter Pattern

The swappable auth system is designed around a port interface:

```typescript
// packages/auth/src/auth.adapter.port.ts
export interface IAuthAdapter {
  verifyToken(token: string): Promise<AuthUser>;
}

export interface AuthUser {
  id: string;
  email: string;
  role?: string;
}
```

The `AuthModule` takes an environment variable `AUTH_PROVIDER=supabase|jwt` and binds the correct adapter. Switching from Supabase to a custom JWT provider means changing one env var and zero application code.

---

## Setup Wizard

Running `pnpm setup` (or `npx create-nestjs-template`) launches an interactive CLI:

```
? What is your project scope name? (e.g. @myorg) ›
? What is your project name? ›
? Auth provider? › Supabase (default) / Custom JWT
? Database host? (default: localhost:5432) ›
? Enable Redis / BullMQ job queue? › y/n
? Generate example 'identity' module? › y/n (default: y)
```

The wizard:
1. Replaces all `@template` scope references with the chosen scope
2. Updates `package.json` names across the monorepo
3. Writes `.env` from `.env.example` with provided values
4. Runs `pnpm install` automatically
5. Optionally generates the sample module

---

## CLI Generator — `pnpm gen:module <name>`

Scaffolds a complete DDD bounded context. Example: `pnpm gen:module product`

**Generates:**

| Layer | File |
|---|---|
| Domain entity | `packages/domain/src/product/entities/product.entity.ts` |
| Value object | `packages/domain/src/product/value-objects/product-id.vo.ts` |
| Domain event | `packages/domain/src/product/events/product-created.event.ts` |
| Repository port | `packages/domain/src/product/ports/product.repository.port.ts` |
| Use case | `packages/domain/src/product/use-cases/create-product.use-case.ts` |
| Drizzle schema | `packages/database/src/schema/products.schema.ts` |
| DB adapter | `packages/database/src/adapters/drizzle-product.repository.ts` |
| Zod schemas | `packages/shared/src/schemas/product.schemas.ts` |
| NestJS module | `apps/api/src/modules/product/product.module.ts` |
| NestJS controller | `apps/api/src/modules/product/product.controller.ts` |
| NestJS service | `apps/api/src/modules/product/product.service.ts` |
| React feature | `apps/web/src/features/product/` (hooks, components, page) |

Then prints: `✅ Module 'product' generated. Don't forget to import ProductModule in app.module.ts`

---

## DDD Layer Boundaries

```mermaid
graph TD
    subgraph "apps/web"
        UI[React Components]
        Hooks[TanStack Query]
    end
    subgraph "apps/api"
        Controllers[Controllers]
        AppSvc[App Services]
        Guards[Auth Guards]
    end
    subgraph "packages/domain — zero deps"
        Entities[Entities / AggregateRoots]
        VOs[Value Objects]
        UseCases[Use Cases]
        Ports[Repository Ports]
    end
    subgraph "packages/database — Drizzle"
        Adapters[Repository Adapters]
        DrizzleClient[Drizzle Client]
    end
    subgraph "packages/auth"
        AuthPort[IAuthAdapter]
        SupabaseAdp[SupabaseAdapter]
        JWTAdp[JWTAdapter]
    end
    subgraph "packages/shared — Zod"
        Schemas[Zod Schemas]
        Types[Shared Types]
    end

    UI --> Hooks -->|HTTP| Controllers
    Guards --> AuthPort
    AuthPort --> SupabaseAdp
    AuthPort -.-> JWTAdp
    Controllers --> AppSvc --> UseCases
    UseCases --> Ports
    Ports -.->|implements| Adapters --> DrizzleClient
    Controllers --> Schemas
    UI --> Schemas
```

---

## Phase 0 — Scaffold + Config Packages (~45 min)

**Goal**: Empty monorepo with shared configs, Docker, and the setup wizard entry point.

### Files to create
1. `package.json` — root, private, pnpm 9.x, Node ≥ 20
2. `pnpm-workspace.yaml` — `apps/*`, `packages/*`, `tools/*`
3. `turbo.json` — `build`, `dev`, `lint`, `typecheck`, `test` tasks
4. `packages/typescript-config/` — `base.json`, `nest.json`, `react.json`
5. `packages/eslint-config/` — `base.js`, `nest.js`, `react.js`
6. `docker-compose.yml` — Postgres 16 + Redis 7
7. `.env.example` — documented env vars (DB_URL, SUPABASE_URL, SUPABASE_ANON_KEY, AUTH_PROVIDER, etc.)
8. `.prettierrc`, `.gitignore`
9. `scripts/setup.ts` — wizard skeleton using `@clack/prompts`
10. Root `README.md` — architecture + quickstart

### Verification
- `pnpm install` ✅
- `turbo build` exits clean (no apps yet)
- `pnpm setup` prints wizard prompt

---

## Phase 1 — DDD Core Packages (~1.5 hrs)

**Goal**: `domain`, `shared`, `database`, `auth` packages — all compiling via tsup, properly typed.

### 1a. `packages/domain` — Pure TypeScript, zero deps

- `tsup` for dual CJS+ESM output
- **Building blocks** (`src/shared/`):

| File | Purpose |
|---|---|
| `entity.base.ts` | `Entity<TId>` — identity equality, timestamps |
| `aggregate-root.base.ts` | `AggregateRoot<TId>` — holds `domainEvents[]` array |
| `value-object.base.ts` | `ValueObject<TProps>` — structural equality, frozen |
| `domain-event.base.ts` | `IDomainEvent` interface |
| `repository.port.ts` | `IRepository<T>` — `findById`, `save`, `delete` |
| `use-case.port.ts` | `IUseCase<TIn, TOut>` — `execute(input): Promise<Result<TOut>>` |
| `result.ts` | `Result.ok<T>` / `Result.fail<E>` — no thrown exceptions in domain |

- **Sample bounded context** (`src/identity/`): `User` entity, `Email` value object, `UserCreatedEvent`, `IUserRepository` port, `CreateUserUseCase`

### 1b. `packages/shared` — Zod + Types

- `tsup`, depends only on `zod`
- `createUserSchema`, `ApiResponse<T>`, `PaginatedResponse<T>`, error constants

### 1c. `packages/database` — Drizzle

- `drizzle-orm` + `postgres` (postgres.js driver)
- `drizzle-kit` for migrations
- `DatabaseModule` — NestJS `@Global()` DynamicModule injecting the Drizzle client
- `schema/users.schema.ts` — Drizzle table for `users`
- `adapters/drizzle-user.repository.ts` — implements `IUserRepository` from domain
- `drizzle.config.ts` — points to DB_URL env var

### 1d. `packages/auth` — Swappable Auth

- `IAuthAdapter` port interface
- `SupabaseAdapter` — verifies Supabase JWT using `@supabase/supabase-js`
- `JWTAdapter` — verifies a standard RS256/HS256 JWT locally
- `AuthModule` — reads `AUTH_PROVIDER` env var, binds the correct adapter as `IAuthAdapter` token

### Verification
- `turbo build --filter="./packages/*"` ✅
- Unit test: `Email` VO rejects `"not-an-email"`
- Unit test: `CreateUserUseCase` returns `Result.ok` with in-memory stub repository

---

## Phase 2 — NestJS API (`apps/api`) (~2 hrs)

**Goal**: Running NestJS server with health check, Swagger, auth guard, Drizzle DB, and the wired `identity` module.

### Steps

1. **Bootstrap**: Fastify adapter, global `ValidationPipe`, CORS, Swagger at `/api/docs`
2. **`app.module.ts`**: imports `ConfigModule`, `DatabaseModule`, `AuthModule`, `HealthModule`, `IdentityModule`
3. **Common infrastructure**:
   - `auth.guard.ts` — injects `IAuthAdapter`, calls `verifyToken()`
   - `logging.interceptor.ts` — request/response logging via nestjs-pino
   - `all-exceptions.filter.ts` — maps domain `Result.fail` → HTTP error responses
   - `zod-validation.pipe.ts` — validates using schemas from `@template/shared`
4. **Health module**: `GET /health` → `{ status, timestamp, version, db: "connected" }`
5. **Identity module** (sample):
   - `identity.module.ts` — provides `DrizzleUserRepository` as `IUserRepository`
   - `identity.controller.ts` — `POST /users`, `GET /users/:id`, `GET /users`
   - `identity.service.ts` — instantiates and calls `CreateUserUseCase`
6. **DB scripts** in `package.json`:
   - `db:migrate` → `drizzle-kit migrate`
   - `db:generate` → `drizzle-kit generate`
   - `db:studio` → `drizzle-kit studio`

### Verification
- `pnpm --filter api dev` starts ✅
- `GET /health` → 200
- `POST /users` with valid body → 201 with user
- `POST /users` with invalid body → 422 with Zod error details
- `GET /api/docs` renders Swagger UI ✅
- Auth guard rejects missing/invalid token → 401

---

## Phase 3 — React Frontend (`apps/web`) (~2 hrs)

**Goal**: Vite + React 18 + Tailwind v4 + shadcn/ui with the sample `identity` feature wired to the API.

### Steps

1. **Bootstrap** Vite + React TS template; add `@tailwindcss/vite` plugin; configure path aliases (`@/` → `src/`)
2. **shadcn/ui** init: `components.json` configured, base components installed: `button`, `card`, `input`, `dialog`, `table`, `toast`
3. **App shell**: sidebar layout, dark mode toggle, `Toaster` provider (sonner), React Query `QueryClientProvider`
4. **`src/lib/api-client.ts`**: typed fetch wrapper reading `VITE_API_URL` from env, injects auth token from store
5. **`src/stores/auth.store.ts`**: Zustand store — `{ user, token, isAuthenticated, login(), logout() }`
6. **Sample feature** (`src/features/identity/`):
   - `hooks/use-users.ts` — `useUsers()` query, `useCreateUser()` mutation
   - `components/user-list.tsx` — shadcn Table, loading skeleton, empty state
   - `components/create-user-dialog.tsx` — shadcn Dialog + Form validated with `createUserSchema` from `@template/shared`
   - `pages/users-page.tsx` — assembles list + dialog
7. **Routing**: React Router v6 with `<Outlet>` layout pattern

### Verification
- `pnpm --filter web dev` starts ✅
- Users page renders with mock/real API data
- Create user form shows Zod validation errors inline
- Shared schema powers both API validation and frontend form — zero duplication

---

## Phase 4 — CLI Generator + Polish (~1.5 hrs)

**Goal**: `pnpm gen:module <name>` works end-to-end, README is complete, DX is polished.

### 4a. `tools/gen-module/`

- Entry: `tsx tools/gen-module/index.ts <name>`
- Uses `handlebars` for templating, `fs-extra` for file ops
- Reads module name → converts to `camelCase`, `PascalCase`, `kebab-case`
- Generates all 13 files listed in the generator section above
- Appends import to `apps/api/src/app.module.ts` (with AST or regex+comment marker)
- Prints colored summary of all generated files

### 4b. Setup Wizard (`scripts/setup.ts`)

- Uses `@clack/prompts` for beautiful interactive CLI
- Prompts: scope name, project name, auth provider, DB URL, Redis toggle, sample module toggle
- Performs token replacement across all `package.json` files and configs
- Writes `.env` file
- Runs `pnpm install` as a child process with spinner
- Ends with: `🚀 Your monorepo is ready! Run: pnpm dev`

### 4c. README

Covers:
- Architecture diagram (Mermaid)
- Quickstart (`git clone` → `pnpm setup` → `pnpm dev`)
- Package descriptions
- Adding a new bounded context (`pnpm gen:module <name>`)
- Switching auth providers
- Switching DB (Drizzle config)
- Environment variables reference
- Turbo task graph

### Verification
- `pnpm gen:module product` generates all 13 files correctly ✅
- Generated module builds with `turbo build` ✅
- README renders correctly on GitHub ✅

---

## Verification Plan

### Automated Tests
- `turbo test` — unit tests for domain layer (Result monad, value objects, use cases)
- `turbo typecheck` — all packages and apps pass `tsc --noEmit`
- `turbo build` — full monorepo builds from clean

### Manual Verification
- `pnpm setup` wizard runs, replaces scope, writes `.env`, runs install
- `docker compose up -d` starts Postgres + Redis
- `pnpm db:migrate` applies migrations
- `pnpm dev` starts both API + web in parallel via Turborepo
- `pnpm gen:module orders` generates a new module that compiles clean

---

## Estimated Total Time

| Phase | Estimated |
|---|---|
| Phase 0 — Scaffold + Config | ~45 min |
| Phase 1 — DDD Core Packages | ~1.5 hrs |
| Phase 2 — NestJS API | ~2 hrs |
| Phase 3 — React Frontend | ~2 hrs |
| Phase 4 — CLI + Polish | ~1.5 hrs |
| **Total** | **~8 hrs** |
