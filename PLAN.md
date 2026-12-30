# PLAN — Export Compass milestones and progress

Sequence (guide §2): **foundation → first complete journey → reliability and privacy → beta → launch → operations**.
Statuses and their proof: `AGENTS.md` §5. Exit tests are Given / When / Then and need evidence before a status changes.

## Overview

| ID  | Milestone                                         | Depends on                     | Owner                      | Status      | Evidence |
| --- | ------------------------------------------------- | ------------------------------ | -------------------------- | ----------- | -------- |
| M0  | Foundation: repo, toolchain, docs, CI file        | —                              | Claude                     | in progress | see M0   |
| M1  | Design system and component gallery               | M0 + founder's design          | Claude; founder approves   | in progress | see M1   |
| M2  | Readiness check (first complete journey)          | M1 (tokens), PRD approved      | Claude                     | in progress | see M2   |
| M3  | Backend, accounts, saving                         | M2; GitHub + Supabase decision | Claude; founder (accounts) | planned     |          |
| M4  | Value proposition: why will they buy from me      | M2                             | Claude                     | in progress | see M4   |
| M5  | AI assistance behind a server function (optional) | M4; OpenAI account             | Claude                     | planned     |          |
| M6  | Reliability, privacy, consented telemetry         | M3                             | Claude                     | planned     |          |
| M7  | Subscription                                      | M4; payment provider choice    | Claude + founder           | parked      |          |
| M8  | Launch: domain, hosting, public pages, beta       | M6; spending approval          | Claude + founder           | planned     |          |
| M9  | Operations: monitoring, backups, restore drill    | M8                             | Claude + founder           | planned     |          |

The **first releasable version** is M2 + M6 + M8 (a free readiness check with privacy pages).

## M0 — Foundation

| #    | Exit test                                                                                                    | Status | Evidence                                                                                                  |
| ---- | ------------------------------------------------------------------------------------------------------------ | ------ | --------------------------------------------------------------------------------------------------------- |
| M0-1 | Given a fresh clone, when `npm ci` then `npm run check`, then typecheck, lint, format and tests all pass     | tested | local 2026-12-20: 68 tests pass; CI run 50555494214 passed on PR #1 (install from lockfile, check, build) |
| M0-2 | Given `npm run build`, then the production build succeeds and `/en` and `/ar` are prerendered                | built  | local build 2026-12-20, Next.js 16.5.3                                                                    |
| M0-3 | Given `/` with an Arabic browser, then it redirects to `/ar`; otherwise `/en`; `<html>` has `lang` and `dir` | built  | curl against `next start` 2026-12-20                                                                      |
| M0-4 | Given the repo, then `.env*` is ignored, `.env.example` holds names only, and no secret is in git            | built  | `.gitignore`, `.env.example`                                                                              |
| M0-5 | `docs/FOUNDATION_CHECKLIST.md` maps every guide stage and prompt with a disposition                          | built  | that file                                                                                                 |
| M0-6 | CI workflow runs install, check and build on every PR                                                        | tested | CI workflow ran on PR #1 and passed (run 50555494214)                                                     |
| M0-7 | Playwright runs at 360 / 820 / 1280 px in both languages                                                     | tested | `e2e/`, 16 tests, local 2026-12-26 and CI on PR #8                                                        |

## M1 — Design system

Input: the founder's design system, received 2026-12-26 (`docs/sources/design-system-reference.jpg`). Merged to `main` as `feeed4c` (PR #3); CI run 51982856411 passed (`npm ci`, check, build). M1 stays in progress until every exit test is met.

| #    | Exit test                                                                                                                                | Status | Evidence (local, 2026-12-26, be82d15)                                                                           |
| ---- | ---------------------------------------------------------------------------------------------------------------------------------------- | ------ | --------------------------------------------------------------------------------------------------------------- |
| M1-1 | Tokens (colour by purpose, type, spacing, radius, motion) live in `src/theme` or CSS variables; no raw colours in components             | tested | `src/theme/tokens.test.ts` passes                                                                               |
| M1-2 | Button, Field, Radio/Checkbox group, Card, Tag, Meter, Dialog, Toast exist with default/busy/error/disabled states in a dev-only gallery | built  | gallery tests pass; `next start` returns 404 for the gallery                                                    |
| M1-3 | Contrast test passes for every token pair in light and dark                                                                              | tested | pairs listed in `src/theme/contrast.ts` pass                                                                    |
| M1-4 | The gallery works at 360–1280 px, in English and Arabic, with keyboard only                                                              | built  | 360 / 820 / 1280 in both languages checked in the built-in browser; keyboard only partly checked (not finished) |

## M2 — Readiness check

Requirements: `docs/PRD.md` FR-01…FR-20. Pure rules in `src/domain/`, questions in `messages/{en,ar}.json`.

| #    | Exit test                                                                                                                                                   |
| ---- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| M2-1 | Given the route question, when I choose own / third party / mixed, then only the questions I control or must verify appear (FR-03, FR-04)                   |
| M2-2 | Given each route, then blockers match the route (direct: own entity and exporters register; third party: partner's valid registration) (FR-07)              |
| M2-3 | Given conflicting answers, then Continue is blocked with a plain explanation (FR-09)                                                                        |
| M2-4 | Given I answer "I pack it" or not, then packing questions show or hide (FR-05)                                                                              |
| M2-5 | Given all questions answered, then the result shows verdict, score, section percentages and an action plan; points are never shown on options (FR-10…FR-12) |
| M2-6 | Given I close and reopen the page, then my answers are restored from this browser, and Start over asks before deleting (FR-14)                              |
| M2-7 | Given the result, then I can download a text file and print a clean page (FR-13)                                                                            |
| M2-8 | Every rule in `src/domain/` has unit tests; one Playwright test per route; Arabic and English parity test passes                                            |

Evidence so far (2026-12-26, merged as `feeed4c`, CI run 51982856411; browser checks local): the page is rebuilt on the design system; 108 tests and the build pass; route choice, a blocked conflict, the result and restored answers were seen in the built-in browser. Still missing: Playwright, print and download checks, PRD approval.

The check now has steps and several products (D20–D33). Extra exit tests: two products with different answers get two different results (FR-22); answers saved in the old format become product 1.

## M4 — Why will they buy from me?

Moved ahead of accounts (M3) by the founder on 2026-12-26: it is free, open to everyone and saved in the browser. Requirements: `docs/PRD.md` VP-01…VP-15. Rules in plain words: `docs/LOGIC.md` §3.

| #     | Exit test                                                                                                                                                                                                                         |
| ----- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| M4-1  | Given someone who skipped the readiness check, then only the route and the product details are asked first                                                                                                                        |
| M4-2  | Given an answer without complete, valid evidence, then it says "claimed, not proven" and no sentence is written (VP-05, VP-12)                                                                                                    |
| M4-3  | Given a higher price with nothing proven, then the conflict shows at once; when evidence is added, the same answers give a "strong reason"                                                                                        |
| M4-4  | Given two trade terms that differ, then no price difference is shown (VP-08)                                                                                                                                                      |
| M4-5  | Given Arabic answers, then the English sentence appears only after the exporter gives the English words (VP-13)                                                                                                                   |
| M4-6  | Every rule has a unit test; one Playwright test does the whole journey by hand                                                                                                                                                    |
| M4-7  | Given no chosen reason that solves the main problem, then the site says so at once and writes no pitch; when one does, the pitch opens with it (VP-16, VP-17)                                                                     |
| M4-8  | Given the exporter's earlier answers, then up to three reasons are suggested with the answers behind them, and never one that those answers contradict (VP-18)                                                                    |
| M4-9  | Given a chosen reason, then the result shows its four checks; a second reason without evidence, or that the buyer did not ask for, stays out of the pitch (VP-19)                                                                 |
| M4-10 | Given a guessed problem, an unknown supplier or a vague answer, then the result is never "strong", and the plan says what to fix first (VP-11, VP-20)                                                                             |
| M4-11 | Given a document that cannot show the point, then it does not count and the plan asks for one that can (VP-20)                                                                                                                    |
| M4-12 | Given a written pitch, then it ends with the smallest order, monthly quantity, price with trade term and a working contact; a price that is for the export company, unclear or below cost stays out and the page says why (VP-21) |
| M4-13 | Given a price with a trade term, then the port or town of that term can be named (optional), is written after the term in the pitch, and is emptied when a new term means another kind of place (VP-22)                           |

## M3, M5 … M9

Exit tests are written when each milestone starts (guide §5–§11). Key constraints now: Supabase with separate staging and production, RLS tested as owner / other user / signed-out (M3); no claim without evidence (M4); AI never decides a result (M5); consent before analytics (M6); payments only after provider choice and approval (M7); domain and hosting cost money, so approval first (M8); restore drill timed and recorded (M9).

## Progress log

| Date       | Milestone | Change                                                            | Evidence                                                     |
| ---------- | --------- | ----------------------------------------------------------------- | ------------------------------------------------------------ |
| 2026-12-20 | M0        | New project started: git, Next.js 16.5.3 shell, i18n, tests, docs | this working tree (no commit yet)                            |
| 2026-12-26 | M1        | Design system from the founder's picture, components, gallery     | 104 tests, build; `be82d15`                                  |
| 2026-12-26 | M1, M2    | Home, check page, header and footer rebuilt on the design system  | 108 tests, build; `be82d15`                                  |
| 2026-12-26 | M1, M2    | Design system and rebuilt pages merged to `main` (PR #3)          | `feeed4c`, CI run 51982856411                                |
| 2026-12-26 | M2, M4    | Several products, Part 2, microphone, browser tests (PR #5 to #8) | `docs/TESTING.md`; 225 unit and 16 browser tests             |
| 2026-12-26 | M4        | The buyer's question, one strongest value, and the pitch          | 236 unit and 16 browser tests, local; `feat/buyer-pitch`     |
| 2026-12-26 | M4        | One or two reasons, suggested and checked from the answers        | 263 unit and 16 browser tests, local; `feat/reason-analysis` |
