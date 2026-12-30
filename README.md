# Export Compass

A free, bilingual (Arabic / English) website that tells an exporter whether they are ready to export and what to fix first. Egypt first, all countries later.

## Run it

```powershell
npm install
npm run dev        # http://localhost:3000 (redirects to /en or /ar)
npm run check      # typecheck + lint + format check + tests
npm run build      # production build
```

Needs Node 22.13 or newer (developed on Node 26). See `docs/SETUP.md`.

## Where things are

Rules for contributors and assistants: `AGENTS.md`. Plan and status: `PLAN.md`. Requirements: `docs/PRD.md`. Decisions: `docs/DECISIONS.md`. Latest session: `docs/HANDOFF.md`. The old HTML prototype is kept in `prototype/` for reference only.
