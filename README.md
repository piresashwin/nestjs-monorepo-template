# TradeX Monorepo Template — NestJS + React + DDD

A production-ready, highly scalable monorepo starter designed for modern web applications. This template combines the power of **NestJS**, **React**, and **Domain-Driven Design (DDD)** principles, all orchestrated by **Turborepo** and **pnpm workspaces**.

---

## 🏗️ Architecture Overview

This monorepo is built on a modular, multi-package architecture that enforces clean separation of concerns and promotes code reuse across the entire stack.

### Layered Structure
- **Apps**: High-level applications (`api`, `web`) that consume shared packages.
- **Packages**: Domain-driven, reusable modules (`domain`, `auth`, `database`, `shared`).
- **Tools**: Productivity scripts and code generators.

### Domain-Driven Design (DDD)
The core business logic resides in `packages/domain`, which is completely decoupled from any framework dependencies. This ensures that your business rules are pure, testable, and future-proof.
- **Entities & Aggregate Roots**: Business objects with identity and lifecycle.
- **Value Objects**: Immutable objects that describe aspects of the domain.
- **Use Cases**: Orchestrate business logic and interact with ports.
- **Ports**: Interface definitions for repositories and external services.

---

## 🚀 Key Features

- **Monorepo Management**: Powered by [Turborepo](https://turbo.build/) for high-speed builds and task orchestration.
- **API Framework**: [NestJS](https://nestjs.com/) with Fastify adapter for maximum performance and a robust module system.
- **Frontend Stack**: [React](https://react.dev/) + [Vite](https://vitejs.dev/) + [Tailwind v4](https://tailwindcss.com/) + [shadcn/ui](https://ui.shadcn.com/).
- **Database / ORM**: [Drizzle ORM](https://orm.drizzle.team/) for type-safe, schema-as-code database management with Postgres.
- **Swappable Auth**: Flexible auth adapter pattern supporting **Supabase Auth** and **Custom JWT** out of the box.
- **CLI Generator**: `pnpm gen:module <name>` — scaffolds a full DDD bounded context across all layers in seconds.
- **Setup Wizard**: Interactive CLI for project initialization and branding.
- **Infrastructure**: Pre-configured Docker Compose for Postgres and Redis.

---

## 📂 Project Structure

```text
.
├── apps/
│   ├── api/                # NestJS (Fastify) Backend
│   └── web/                # React (Vite) Frontend
├── packages/
│   ├── domain/             # 🧠 Pure DDD Business Logic
│   ├── database/           # 💾 Drizzle Schema & Client
│   ├── auth/               # 🔐 Swappable Auth Adapters
│   ├── shared/             # 🤝 Shared Zod Schemas & Types
│   ├── eslint-config/      # 🚨 Shared ESLint Rules
│   └── typescript-config/  # 📘 Shared TS Configs
├── tools/
│   └── gen-module/         # 🛠️ CLI Scaffolding Tool
└── scripts/
    └── setup.ts            # 🧙 Setup Wizard
```

---

## 🏁 Getting Started

### 1. Prerequisites
- [Node.js](https://nodejs.org/) (>= 20.x)
- [pnpm](https://pnpm.io/) (>= 9.x)
- [Docker](https://www.docker.com/) (for Postgres/Redis)

### 2. Installation
Clone the repository and run the setup wizard:
```bash
git clone <your-repo-url>
cd nestjs-monorepo-template
pnpm setup
```

### 3. Environment Setup
Fill in your credentials in the generated `.env` file:
```env
DB_URL=postgres://postgres:password@localhost:5432/tradedb
SUPABASE_URL=your_supabase_url
SUPABASE_ANON_KEY=your_supabase_anon_key
AUTH_PROVIDER=supabase
```

### 4. Running the Project
```bash
# Start infrastructure
docker-compose up -d

# Run all services in development mode
pnpm dev
```

---

## 🛠️ Development Tools

### Scaffolding a New Module
Create a new bounded context across all layers (Domain, API, Web, DB):
```bash
pnpm gen:module product
```
This generates:
- Domain Entity, Use Case, and Repository Port
- Drizzle Schema and Adapter
- NestJS Controller and Service
- React Hooks and Components

### Database Migrations
Manage your database schema using Drizzle Kit:
```bash
pnpm --filter @template/database db:generate  # Generate migration
pnpm --filter @template/database db:migrate   # Apply migration
pnpm --filter @template/database db:studio    # Open Drizzle Studio
```

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request or open an Issue for any bugs or feature requests.

## 📄 License

This project is licensed under the [MIT License](LICENSE).
