# Ankur International frontend presentation

A responsive, frontend-only Next.js presentation for Ankur International. It includes public pages, a donor workspace, and an organization workspace. Donations, registrations, approvals, reports, and role switching are **local simulations**. The site does not collect money, authenticate users, send messages, or issue tax receipts.

## Preview

[Desktop homepage](docs/preview-home.png) · [Mobile homepage](docs/preview-mobile.png)

## Run locally

Use Node.js 22 LTS, version 22.12 or later.

```bash
npm ci
npm run dev
```

Open `http://127.0.0.1:3000`. No environment variables, database, or service credentials are required.

## Quality checks

```bash
npm run lint
npm run typecheck
npm test
npm run build
npm run test:e2e
```

The production script uses Next.js 16's documented `--webpack` fallback because Turbopack's CSS worker exits unexpectedly in the current Windows environment. Development still uses Turbopack. Playwright uses the locally installed Microsoft Edge and starts the dev server when needed.

## Presentation routes

- `/` — mission, fields of work, initiatives, stories, and ways to help.
- `/projects` and `/projects/samonta-orphanage` — source-based project exploration.
- `/donate` — a three-step contribution simulation; no payment fields.
- `/donor/dashboard` — sample giving, updates, preferences, and recurring preview.
- `/admin` — sample metrics, projects, donations, funds, expenses, events, volunteers, content, reports, and settings.
- `/events` — sample event discovery and registration.
- `/impact` and `/credits` — clearly marked sample values, source references, and photography credits.

The organization workspace has a reset control at `/admin/settings`. Local edits use browser storage under `ankur-demo-v1`. Public forms keep entered names, emails, and messages in component memory only; they are not saved to browser storage.

## Stack and sources

Next.js 16 App Router, React 19, TypeScript, Tailwind CSS 4, Radix/shadcn patterns, React Hook Form, Zod, Motion, GSAP, Recharts, Vitest, and Playwright. Fonts are hosted locally. `skills/` contains the original ten scoped project skills plus `ankur-unslop-copy` for public-facing writing. `docs/skill-sources/manifest.json` pins their upstream references.

Organizational summaries link to Ankur's public pages. Present-day operations, outcomes, financial values, eligibility, and status require confirmation with Ankur. Stock photography is illustrative and does not portray Ankur's work or beneficiaries.

## Deployment

The frontend can be deployed to a Next.js-compatible host after the organization reviews the content, rights, and presentation. The demo must remain visibly simulated until server-side identity, payments, permissions, and data governance are implemented and approved. See [FUTURE_BACKEND_PLAN.md](FUTURE_BACKEND_PLAN.md).
