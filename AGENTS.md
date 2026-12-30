# AGENTS.md — durable rules for every coding assistant and contributor

Shared source of truth. Tool-specific files (for example `CLAUDE.md`) only point here.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## 1. What this repo is

Export Compass: a bilingual (Arabic RTL / English) **website** for Egyptian exporters first, all countries later. Phase 1 is free and answers one question: **am I ready to export?** Later: value proposition, then a paid subscription. Next.js (App Router) + TypeScript. Backend (later): Supabase. AI (later): server-side only.

## 2. Source-of-truth files (one home per rule)

| Topic                               | File                                 |
| ----------------------------------- | ------------------------------------ |
| Product requirements                | `docs/PRD.md`                        |
| Decisions                           | `docs/DECISIONS.md`                  |
| Milestones, status, evidence        | `PLAN.md`                            |
| Guide coverage + accounts/toolchain | `docs/FOUNDATION_CHECKLIST.md`       |
| Setup and versions                  | `docs/SETUP.md`                      |
| Architecture, data flow, config     | `docs/ARCHITECTURE.md`               |
| Branching, PRs, releases            | `docs/WORKFLOW.md`                   |
| Tests and QA matrix                 | `docs/TESTING.md`                    |
| Data inventory, vendors             | `docs/PRIVACY.md`, `docs/VENDORS.md` |
| Owner-only account actions          | `docs/ACCOUNTS.md`                   |
| Design system                       | `docs/DESIGN.md`                     |
| Readiness logic, in plain words     | `docs/LOGIC.md`                      |
| Market facts with sources           | `docs/reference/`                    |
| Latest session state                | `docs/HANDOFF.md`                    |
| Original inputs (read-only)         | `docs/sources/`, `prototype/`        |

## 3. Session start

1. `git status` and `git branch --show-current`; never work directly on `main`.
2. Read `docs/HANDOFF.md`, then the current milestone in `PLAN.md`, then the PRD requirements it cites.
3. For framework work, read the **installed** version's docs (`node_modules/next/dist/docs/`). Check `package.json` before assuming a version.

## 4. Session finish

Update `docs/HANDOFF.md` (task · branch · files changed · checks actually run with results · status · open decision / next action) and the evidence column in `PLAN.md` and `docs/FOUNDATION_CHECKLIST.md`.

## 5. Status vocabulary (never upgrade a status without its proof)

`planned` → `built` (code merged; proof: commit) → `tested` (automated checks pass; proof: CI run or recorded local output) → `browser verified` (checked at 360 / 820 / 1280 px in English and Arabic; proof: date, browser, commit) → `published` → `verified live`.

## 6. Product rules that code must enforce

- **Never fabricate:** no invented certifications, volumes, lead times, prices, clients or market statistics.
- **Rules decide, AI explains:** scoring, blockers, contradictions and which questions appear live in `src/domain/` as pure, unit-tested TypeScript. AI never decides a result.
- **Ask only what the person controls or must verify.** The route (own company / third-party exporter / mixed) decides which questions appear and what blocks.
- **Reference is not proof:** market facts come only from managed reference content with source and last-verified date, labelled "Reference — verify with official source". Never state that a product is compliant.
- Claims a user cannot prove stay "claimed"; nothing becomes "verified" without evidence.

## 7. Engineering rules

- TypeScript `strict`. No `any` without a comment explaining why.
- Folders: routes in `src/app/[lang]` stay thin; UI primitives in `src/components/ui/`; tokens in `src/theme/`; feature code in `src/features/<feature>/`; pure business rules in `src/domain/` (no React, no I/O); helpers in `src/lib/`; strings in `messages/{en,ar}.json`.
- **No hard-coded user-facing strings.** Every string goes through `messages/`; `en` and `ar` keys stay in parity (a test checks it).
- **RTL-safe CSS:** logical properties only (`margin-inline-start`, `padding-inline-end`, `inset-inline-start`, `text-align: start`); lint bans physical left/right in TypeScript styles. HS codes, certificate IDs and numbers render LTR.
- **Accessibility:** semantic HTML first, visible labels, full keyboard use, visible focus, min target 44×44, contrast checked in light and dark, never status by colour alone, respect reduced motion.
- **Responsive:** every page works from 360 px phones to wide desktops, in both languages. Pages are reachable by URL.
- **States:** every data screen designs loading, empty, error with retry, and offline.
- Data access through typed functions in `src/features/<feature>/api.ts`; never call Supabase from presentation components. The server is the authority for ownership and permissions: RLS on every exposed table, tested for owner / other user / signed-out.
- Fonts: system font stack for now (no third-party font requests).

## 8. Secrets and data

- Only client-safe config is `NEXT_PUBLIC_*`. Everything else lives in the host or Supabase secret store, **never in git, chat, logs or screenshots**.
- `.env.example` holds names only; real `.env*` files are git-ignored.
- Fictional, synthetic test data only. Never commit real exporter data.
- Logs and analytics must not contain free text typed by users.

## 9. Change loop

One branch + PR per coherent slice (`feat/…`, `fix/…`, `chore/…`, `docs/…`). Before opening a PR run `npm run check` (typecheck + lint + format check + tests) and `npm run build`. Review your own diff for authorization, old-data compatibility, retries, privacy and UI states. Never force-push `main`, never skip hooks, never commit secrets.

## 10. Ask the founder before

Product-direction changes, spending money or provisioning paid resources, creating or pushing to a remote repository, creating accounts or projects at vendors, changing production, publishing, anything irreversible, and any change to privacy behaviour. Routine reversible engineering choices: decide, then record in `docs/DECISIONS.md` if they matter later.

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
