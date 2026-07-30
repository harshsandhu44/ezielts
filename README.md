# ezielts

Monorepo for [ezieltsonline.com](https://www.ezieltsonline.com) — an IELTS coaching landing page.

## Stack

- **Turborepo** — task orchestration across workspaces
- **pnpm** — package manager (workspaces)
- **Apps:** `apps/web` — Next.js 15 App Router landing page

## Prerequisites

- [Node.js](https://nodejs.org) v20+
- [pnpm](https://pnpm.io) v11+

## Getting started

```bash
pnpm install
pnpm run dev
```

## Commands

| Command               | Description                             |
| --------------------- | --------------------------------------- |
| `pnpm run dev`        | Start all apps in dev mode              |
| `pnpm run build`      | Build all apps                          |
| `pnpm run lint`       | Lint all workspaces                     |
| `pnpm run test`       | Run tests in all workspaces (Vitest)    |
| `pnpm run type-check` | Type-check all workspaces               |
| `pnpm run format`     | Format TS/TSX/MD/JSON with Prettier     |
| `pnpm run clean`      | Remove build artifacts and node_modules |

## Structure

```
ezielts/
├── apps/
│   └── web/          # Next.js landing page
├── packages/         # Shared libraries (reserved)
├── turbo.json
└── package.json
```
