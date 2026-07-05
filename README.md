# Algolus ERP Education Platform

Monorepo for the Algolus ERP Education Platform, based on the technical kickoff document (v1.0, 01/07/2026).

## Stack

- **Frontend**: React 19 + TypeScript + Vite, React Router, MUI, TanStack Query, React Hook Form + Zod, Zustand, Vitest + Testing Library + Playwright.
- **Backend**: Symfony 7.4 LTS + API Platform, Doctrine ORM, PostgreSQL, Redis + Symfony Messenger.
- **Storage**: MinIO (S3-compatible).
- **Containers**: Docker + Docker Compose.
- **Package manager**: pnpm (frontend), Composer (backend).

## Repository structure

```
apps/
  web/      # React + TypeScript + Vite
  api/      # Symfony + API Platform
  mobile/   # React Native (future phase)
packages/
  shared-types/  # Shared TypeScript types
  ui/             # Reusable design system
  eslint-config/  # Shared lint config
infra/      # docker, nginx, ci-cd, monitoring
database/   # migrations, seeds, docs
docs/       # product, brd, srs, architecture, api, ux-ui
tools/      # scripts, generators
```

## Prerequisites

- Node.js 24 LTS + pnpm
- PHP 8.4+ + Composer
- Docker Desktop / Docker Engine
- Git

## Getting started

### 1. Start infrastructure services

```bash
docker compose up -d
```

This starts PostgreSQL (`localhost:5432`), Redis (`localhost:6379`) and MinIO (`localhost:9000`, console on `9001`).

### 2. Frontend (apps/web)

```bash
pnpm install
pnpm dev:web
```

### 3. Backend (apps/api)

```bash
cd apps/api
composer install
php bin/console doctrine:database:create
php bin/console doctrine:migrations:migrate
symfony server:start
```

## Conventions

See the kickoff document for Git branching strategy, PR requirements, coding conventions and CI/CD expectations.
