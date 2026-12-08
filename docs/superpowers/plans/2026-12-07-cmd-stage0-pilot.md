# CMD — Stage 0 Pilot Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Prove the CMD publish loop end to end — a popup banner edited in a real admin UI goes live on a real site within seconds, with no GitHub in the path — before any other CMD feature gets built.

**Architecture:** A single Next.js 15 app hosts Payload CMS (admin UI + Postgres-backed collections) and a small custom public REST endpoint. A site embeds one vanilla-JS snippet (`cmd-banner.js`) that reads its own hostname, fetches that site's current banner config from the public endpoint, and renders it — or renders nothing if the config is missing, disabled, or unreachable (fail open). For Stage 0, one Next.js app instance serves both the admin (`/admin`) and a throwaway demo page (`/`) on the test domain, so the pilot proves the full loop without touching any production site.

**Tech Stack:** TypeScript, Next.js 15 (App Router), Payload CMS 3.x, PostgreSQL (`@payloadcms/db-postgres`), Docker Compose for deployment, Vitest for tests, vanilla JS (no framework) for the embeddable snippet.

**Spec:** CMD Full Internal Plan (Claude Docs artifact, https://claude.ai/artifact/V7aoz2zX7sf2fwtZ6hRdDV) — sections "Architecture Overview", "Feature Roadmap" (Phase 1 item 1), "Never-Failing Design", "Infrastructure", "Validation Plan". Standing quality bar: user-confirmed five constraints (no code bloat, no flow breakage, enterprise grade, organized structure, fully responsive/modern/animated UI over a robust backend) — see memory `cmd-project-standards.md`.

## Global Constraints

- Repo: new GitHub repo `jasoncmdcms2026` (git already authenticated via CLI + HTTPS). GitHub hosts code only — no CI/webhook ever triggers a content publish; content edits reach the live site only via direct DB write + live API fetch.
- Backend: Payload CMS 3.x on Postgres, mounted inside a Next.js 15 App Router project (per Payload 3's own architecture — it is not a separate server).
- Deploy target: Client VPS `129.121.94.176`, credentials in `.secrets/client_vps.json` (never copy the value itself into code, commits, or chat), existing Nginx + Let's Encrypt + Docker stack.
- Test domain: `swanmediation.online` (confirmed) — hosts both the pilot admin and the pilot demo page for Stage 0. No production site (peptides-uk.org, trustlypharma.uk, aminoacidsupplements.co) is touched in this plan.
- Public API surface: only `GET /api/public/banner?domain=<hostname>` is exposed to site snippets — never Payload's raw REST/GraphQL collection endpoints directly, to keep the public attack surface deliberately small.
- Every public response sets `Cache-Control: public, max-age=10` and CORS `Access-Control-Allow-Origin: *` (read-only, non-sensitive data, must be embeddable cross-origin).
- Snippet (`cmd-banner.js`) ships as plain vanilla JS, zero dependencies, embeddable via a single `<script>` tag, must fail open (render nothing) on any fetch error, non-200, timeout, or malformed response.
- No horizontal scroll at any viewport width, on the demo page, the banner widget, and the Payload admin UI.
- Banner widget supports both light and dark host pages (CSS custom properties, `prefers-color-scheme` + explicit override, matching the pattern already fixed in the status-tracker artifact after the 2026-12-07 contrast bug).
- No code bloat: one collection per concern (`Sites`, `Media`, `Banners`), no speculative fields, no unused scaffolding left over from `create-payload-app`'s default starter content.

## Review Focus

- No banner configured, or disabled, for a requesting domain → snippet renders nothing (no empty bar, no layout shift), not an error.
- Central API unreachable, slow, or returns non-200 → snippet gives up within a short timeout and renders nothing; the host page's own load and interactivity are never blocked.
- Banner enabled but its image was never uploaded → widget still renders (heading/text/link), just without an image; never a broken image icon or layout break.
- Very long heading/body text, or a narrow (320px) mobile viewport → banner wraps and truncates safely, never forces horizontal scroll or overlaps page content.
- Visitor dismisses the banner, then the admin changes its content → the new content reappears (dismissal is scoped to the specific banner content shown, not a permanent per-visitor mute); dismissing again only suppresses that same content for the rest of the browser session.

---

## Task 1: Scaffold the Payload + Next.js app

**Files:**
- Create: `apps/cmd/` (via `create-payload-app`, Next.js App Router template, Postgres adapter)
- Create: `apps/cmd/docker-compose.yml` (app + Postgres services, local dev)
- Create: `apps/cmd/.env.example` (`DATABASE_URI`, `PAYLOAD_SECRET`, `NEXT_PUBLIC_SERVER_URL`)
- Modify: `apps/cmd/src/payload.config.ts` (strip starter example collections/blocks that ship by default)

**Interfaces:**
- Produces: a running Payload instance reachable at `http://localhost:3000/admin`, with an empty `payload.config.ts` collections array ready for Task 2.

- [ ] **Step 1: Generate the project**

Run: `npx create-payload-app@latest apps/cmd --template website --db postgres --no-example-data` (or the closest current non-interactive equivalent) inside the new `jasoncmdcms2026` repo root.

- [ ] **Step 2: Remove starter example content**

Delete any example collections/blocks/pages the template scaffolded that CMD does not use (Posts, Pages blocks, example media, etc.) — keep only `payload.config.ts`, the `(payload)` admin/API route group, and the base `app/layout.tsx`.

- [ ] **Step 3: Wire local Postgres via Docker Compose**

`docker-compose.yml` defines a `postgres:16` service and the app service; `.env.example` documents `DATABASE_URI=postgres://cmd:cmd@localhost:5432/cmd_dev`.

- [ ] **Step 4: Verify it boots**

Run: `docker compose up -d postgres && pnpm --dir apps/cmd dev`
Expected: `http://localhost:3000/admin` loads Payload's first-user creation screen, no console errors.

- [ ] **Step 5: Commit**

```bash
git add apps/cmd
git commit -m "chore: scaffold Payload + Next.js app for CMD"
```

## Task 2: Sites, Media, and Banners collections

**Files:**
- Create: `apps/cmd/src/collections/Sites.ts`
- Create: `apps/cmd/src/collections/Media.ts`
- Create: `apps/cmd/src/collections/Banners.ts`
- Modify: `apps/cmd/src/payload.config.ts:collections` (register all three)
- Test: `apps/cmd/tests/collections.test.ts`

**Interfaces:**
- Produces: `Sites` documents with fields `{ name: string, domain: string (unique), status: 'active' | 'paused' }`.
- Produces: `Banners` documents with fields `{ site: relationship(Sites, hasMany:false), enabled: boolean, heading: string, bodyText: string, linkUrl: string, linkLabel: string, image: relationship(Media) | null }`.
- Produces: `Media` upload collection with `{ alt: string }`.
- Consumes (Task 3): these three collections via Payload's Local API (`payload.find`, `payload.findByID`).

- [ ] **Step 1: Write the failing integration test**

```ts
// apps/cmd/tests/collections.test.ts
import { getPayload } from 'payload'
import config from '../src/payload.config'

test('creates a site and an enabled banner for it', async () => {
  const payload = await getPayload({ config })
  const site = await payload.create({ collection: 'sites', data: { name: 'Swan Mediation (pilot)', domain: 'swanmediation.online', status: 'active' } })
  const banner = await payload.create({ collection: 'banners', data: { site: site.id, enabled: true, heading: 'Pilot banner', bodyText: 'CMD is live.', linkUrl: 'https://swanmediation.online', linkLabel: 'Learn more' } })
  expect(banner.site).toBe(site.id)
  expect(banner.enabled).toBe(true)
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `pnpm --dir apps/cmd vitest run tests/collections.test.ts`
Expected: FAIL — collections `sites`/`banners` do not exist yet.

- [ ] **Step 3: Implement the three collection configs**

`Sites.ts`: slug `sites`, fields as above, `domain` has `unique: true` and a lowercase-on-save `beforeValidate` hook (prevents `Swanmediation.online` vs `swanmediation.online` duplicates). `Media.ts`: slug `media`, `upload: true`, field `alt` (text, required). `Banners.ts`: slug `banners`, fields as above, `image` is an upload relationship to `media`. Register all three in `payload.config.ts`.

- [ ] **Step 4: Run test to verify it passes**

Run: `pnpm --dir apps/cmd vitest run tests/collections.test.ts`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add apps/cmd/src/collections apps/cmd/src/payload.config.ts apps/cmd/tests
git commit -m "feat: add Sites, Media, Banners collections"
```

## Task 3: Public banner config endpoint

**Files:**
- Create: `apps/cmd/src/app/api/public/banner/route.ts`
- Test: `apps/cmd/tests/public-banner-endpoint.test.ts`

**Interfaces:**
- Consumes: `Sites`/`Banners` Local API shapes from Task 2.
- Produces: `GET /api/public/banner?domain=<hostname>` → `200` with JSON `{ enabled: boolean, heading?: string, bodyText?: string, linkUrl?: string, linkLabel?: string, imageUrl?: string, version: string }` when a site+enabled banner exist, else `200` with `{ enabled: false }`. `version` is a short hash/string the client uses for dismissal scoping (Review Focus #5) — derive it from the banner's `updatedAt` timestamp. Response always carries `Cache-Control: public, max-age=10` and `Access-Control-Allow-Origin: *`.

- [ ] **Step 1: Write the failing tests**

```ts
// apps/cmd/tests/public-banner-endpoint.test.ts
test('returns enabled:false for an unknown domain', async () => { /* GET ?domain=nope.example -> { enabled: false } */ })
test('returns the enabled banner for a known domain', async () => { /* seed site+banner, GET ?domain=swanmediation.online -> enabled:true, heading matches, version present */ })
test('returns enabled:false when the banner exists but is disabled', async () => { /* ... */ })
test('sets Cache-Control and Access-Control-Allow-Origin headers', async () => { /* ... */ })
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `pnpm --dir apps/cmd vitest run tests/public-banner-endpoint.test.ts`
Expected: FAIL — route does not exist.

- [ ] **Step 3: Implement `GET` handler in `route.ts`**

Look up `sites` by lowercased `domain` query param; if found, look up `banners` where `site` equals that site's id — take the first `enabled: true` one if any. Map `image` to a public URL via Payload's media URL field. Set the two headers on every response, including the `enabled:false` cases.

- [ ] **Step 4: Run tests to verify they pass**

Run: `pnpm --dir apps/cmd vitest run tests/public-banner-endpoint.test.ts`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add apps/cmd/src/app/api/public apps/cmd/tests
git commit -m "feat: public banner config endpoint"
```

## Task 4: `cmd-banner.js` embeddable widget

**Files:**
- Create: `apps/cmd/public/cmd-banner.js`
- Test: `apps/cmd/tests/cmd-banner.dom.test.ts` (jsdom)

**Interfaces:**
- Consumes: the JSON shape produced by Task 3's endpoint.
- Produces: on page load, calls `window.__cmdBannerInit({ apiBase })` (the one configurable value, read from the script tag's `data-api` attribute, defaulting to the script's own origin) which fetches `{apiBase}/api/public/banner?domain={location.hostname}` and renders or no-ops.

- [ ] **Step 1: Write the failing render-logic tests**

```ts
// apps/cmd/tests/cmd-banner.dom.test.ts
test('renders nothing when enabled is false', () => { /* mock fetch -> {enabled:false}; assert no .cmd-banner element added */ })
test('renders heading, body, and link when enabled', () => { /* mock fetch -> enabled:true + fields; assert text content and href */ })
test('renders nothing and does not throw when fetch rejects', () => { /* mock fetch -> Promise.reject(); assert no element, no uncaught error */ })
test('renders nothing when fetch exceeds the timeout', () => { /* fake timers; fetch never resolves; assert bail-out after timeout */ })
test('does not re-render a dismissed version on the same session', () => { /* sessionStorage pre-set to banner's version; assert no element */ })
test('re-renders when the version changes after a prior dismissal', () => { /* sessionStorage has an older version dismissed; new version differs; assert element renders */ })
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `pnpm --dir apps/cmd vitest run tests/cmd-banner.dom.test.ts`
Expected: FAIL — `public/cmd-banner.js` does not exist / exports nothing testable yet.

- [ ] **Step 3: Implement the widget**

Single IIFE, no build step required to embed (plain `<script src="/cmd-banner.js"></script>`). Fetch with an `AbortController` timeout (~2.5s). On success with `enabled:true`, inject a fixed-position bar (top or bottom) with heading, body text, an optional image, a link (if `linkUrl` set), and a close (`×`) button; close button writes `sessionStorage['cmd_banner_dismissed_<domain>'] = version`. Style via a single injected `<style>` tag scoped to a `.cmd-banner` root, CSS custom properties for colors with a `prefers-color-scheme: dark` override, a slide-down entrance transition (`transform`/`opacity`, ~250ms ease-out), hover state on the close button and link, `max-width: 100vw` / `box-sizing: border-box` and wrapping text rules so nothing can force horizontal scroll.

- [ ] **Step 4: Run tests to verify they pass**

Run: `pnpm --dir apps/cmd vitest run tests/cmd-banner.dom.test.ts`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add apps/cmd/public/cmd-banner.js apps/cmd/tests
git commit -m "feat: cmd-banner.js embeddable widget with fail-open behavior"
```

## Task 5: Pilot demo page

**Files:**
- Create: `apps/cmd/src/app/page.tsx` (replaces/overwrites the template's default homepage)

**Interfaces:**
- Consumes: Task 4's `public/cmd-banner.js` via a plain `<script>` tag (no React wrapper needed — it is a static asset).

- [ ] **Step 1: Implement the page**

A minimal, clean static page ("CMD pilot — swanmediation.online") that includes `<script src="/cmd-banner.js" defer></script>` in its `<head>`/body end, with a short note that the banner above/below is live-controlled from `/admin`. No other logic — this page exists purely so the banner has somewhere real to render.

- [ ] **Step 2: Manual verification**

Run: `pnpm --dir apps/cmd dev`, open `http://localhost:3000/`, open `http://localhost:3000/admin`, create a Site (`domain: localhost` for local testing) and an enabled Banner for it, reload `/` within 10s.
Expected: banner appears without a page rebuild or deploy step.

- [ ] **Step 3: Commit**

```bash
git add apps/cmd/src/app/page.tsx
git commit -m "feat: pilot demo page for the live banner"
```

## Task 6: Admin branding pass

**Files:**
- Modify: `apps/cmd/src/payload.config.ts` (`admin.meta`, `admin.components.graphics.Logo`/`Icon`)
- Create: `apps/cmd/src/components/CmdLogo.tsx`
- Create: `apps/cmd/public/favicon.ico` (or reuse an existing brand asset if one exists; otherwise a simple generated mark)

**Interfaces:**
- Produces: the Payload admin UI shows "CMD" branding (title, logo, favicon) instead of Payload's defaults; no functional change to collections.

- [ ] **Step 1: Set `admin.meta.titleSuffix` to `" — CMD"` and `admin.meta.favicon` to the new favicon in `payload.config.ts`.**

- [ ] **Step 2: Add a minimal `CmdLogo` component and register it as `admin.components.graphics.Logo`.**

- [ ] **Step 3: Manual verification**

Run: `pnpm --dir apps/cmd dev`, open `/admin` at mobile width (375px) and desktop width, in both light and dark OS theme.
Expected: no horizontal scroll at either width, logo/branding visible in both themes, Payload's built-in responsive nav still works (hamburger collapse on mobile).

- [ ] **Step 4: Commit**

```bash
git add apps/cmd/src/payload.config.ts apps/cmd/src/components/CmdLogo.tsx apps/cmd/public/favicon.ico
git commit -m "style: CMD branding pass on the Payload admin shell"
```

## Task 7: Deploy to the Client VPS

**Files:**
- Create: `apps/cmd/docker-compose.prod.yml`
- Create: `scripts/nginx/swanmediation.online.conf` (reverse proxy to the app container, `/admin` and `/` and `/api/*` and `/cmd-banner.js` all same upstream)

**Interfaces:**
- Produces: `swanmediation.online` resolves (via existing Nginx + Let's Encrypt convention already used for the other VPS sites) to the running CMD container.

- [ ] **Step 1: Write `docker-compose.prod.yml`**

App container (built from `apps/cmd`, env from a VPS-local `.env`, never committed) + Postgres container with a named volume for persistence.

- [ ] **Step 2: Write the Nginx vhost**

Follow the same template pattern as the existing `scripts/nginx/` configs for peptides-uk.org etc.; proxy all paths to the app container's port; request a Let's Encrypt cert for `swanmediation.online` the same way those sites did.

- [ ] **Step 3: Deploy**

SSH to `129.121.94.176` (credentials from `.secrets/client_vps.json`), `git clone` the new repo, `docker compose -f docker-compose.prod.yml up -d --build`, install the Nginx vhost, reload Nginx, issue the cert.

- [ ] **Step 4: Verify publicly**

Visit `https://swanmediation.online/admin`, create the first admin user, create the pilot Site (`domain: swanmediation.online`) and an enabled Banner. Visit `https://swanmediation.online/`.
Expected: the banner is visible within a few seconds of saving, over HTTPS, matching local behavior from Task 5.

- [ ] **Step 5: Commit**

```bash
git add apps/cmd/docker-compose.prod.yml scripts/nginx/swanmediation.online.conf
git commit -m "chore: VPS deployment config for CMD pilot"
```

## Task 8: Failure drills (Validation Plan stages 2)

**Files:**
- Create: `docs/pilot-validation-log.md` (plain record of what was tested and observed — not code)

**Interfaces:**
- None — this task is manual verification against Task 3's and Task 4's existing behavior; no new production code.

- [ ] **Step 1: Fail-open drill**

On the VPS, `docker compose stop app` (or block the API port) while `swanmediation.online/` (served by a separate static copy, or just observe the already-loaded page) is open. Confirm the banner widget does not throw, does not block the rest of the page, and the page is otherwise fully usable.
Record the observation in `docs/pilot-validation-log.md`.

- [ ] **Step 2: Backup/restore drill**

Take a manual `pg_dump` of the pilot Postgres database, delete a test Banner, restore from the dump, confirm the Banner is back.
Record the observation in `docs/pilot-validation-log.md`.

- [ ] **Step 3: "Mark as Live" checklist**

Walk the four checklist items from the Validation Plan artifact section against the live pilot (fail-open confirmed, mobile width with no layout shift, meets `handoff/` CWV/responsiveness/contrast standards, manually tested by the user) and record pass/fail for each.

- [ ] **Step 4: Commit**

```bash
git add docs/pilot-validation-log.md
git commit -m "docs: Stage 0 pilot validation drill results"
```

---

## Self-Review

1. **Spec coverage:** Stage 0 pilot scope from the brief — Payload+Postgres backend (Task 1–2), no-GitHub instant publish lane for the banner (Task 3–4), fail-open resilience (Task 4, Task 8), validation-first rollout with a real failure drill (Task 8), VPS deployment on the confirmed domain (Task 7), the five standing UI/code quality constraints (threaded through Tasks 4, 5, 6 — responsive/no-h-scroll/animations/hover/dark-light, and "no code bloat" honored by not building Refine/react-admin or a custom admin shell yet). No gaps found for this stage's scope; Sites/Redirects/Contact-info/Analytics/Uptime Kuma are correctly out of scope here — they belong to the Phase 1 rollout plan that follows once Stage 0 passes its gate.
2. **Step scan:** reviewed each step for single-decision clarity; infra steps (Task 7) are command/verify pairs rather than TDD since they configure existing proven tools (Docker, Nginx, Let's Encrypt) rather than new logic.
3. **Type consistency:** `Banners` field names (`site`, `enabled`, `heading`, `bodyText`, `linkUrl`, `linkLabel`, `image`) are used identically in Task 2's collection, Task 3's endpoint mapping, and Task 4's render test fixtures. The endpoint's response field `version` is introduced in Task 3 and consumed in Task 4 — no renaming across tasks.
4. **Review Focus:** all five listed failure modes now have an owning test — no banner (Task 3 test 1 + Task 4 test 1), unreachable API (Task 4 tests 3–4), missing image (covered by Task 4's "renders heading, body, and link" test needing to pass even with no `imageUrl` in the fixture — implementer should include an image-less fixture there), narrow viewport/long text (Task 4 Step 3's CSS rules + Task 6 Step 3's manual mobile-width check), dismissal-vs-version (Task 4 tests 5–6).
5. **Proportion:** plan is longer than the spec's Stage-0-relevant sections because it fixes concrete file paths, field names and test names the spec left open; function bodies are described in prose, not written out, except the one-line hook behavior for `domain` lowercasing which is a genuine spec-level decision (duplicate-domain prevention) worth pinning.
