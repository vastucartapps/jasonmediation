# Binding a site to FlowCMD

This is the reference for any agent or developer building a new site that should be
controlled from FlowCMD (the `jasoncmdcms2026` dashboard, deployed at
`swanmediation.online`). Read this before the site goes live, not after — some of it
is cheapest to do once, at build time, and annoying to retrofit later.

## The model: no persistent connection, no API key

"Binding" a site to FlowCMD is nothing more than two things matching up:

1. A `Site` record exists in FlowCMD's admin with `domain` set to the site's exact
   hostname (e.g. `example.com`, lowercase, no `www.` unless that's the real hostname).
2. The site's own HTML includes the one script tag below.

There is no handshake, no registration call, no secret to configure. Every page view
is an independent request: the browser asks FlowCMD "what's live for this domain?"
and FlowCMD answers from its database. If the domain isn't registered, or nothing is
enabled for it, the answer is simply "nothing" — the site is completely unaffected,
by design (fail open, never fail broken).

## What's live today: client-side widgets (banner / announcement bar)

Add this once, right before `</body>`, on every page the widget should be able to
appear on (in practice: the site's base layout/template, not per-page):

```html
<script src="https://swanmediation.online/cmd-banner.js" defer></script>
```

That is the entire integration. Nothing else is required. **Recommended (not yet
required):** proxy this script through the site's own domain instead of linking to
`swanmediation.online` directly, so unrelated brand sites don't visibly reference each
other in page source / DevTools:

```nginx
location = /cmd-banner.js {
    proxy_pass https://swanmediation.online/cmd-banner.js;
}
```

Then point the `<script src>` above at `/cmd-banner.js` (same-origin) instead of the
full `swanmediation.online` URL. From FlowCMD, a site owner
can then create a Banner for that Site and choose a style:

- `bar` — fixed bottom bar
- `card` — popup card, bottom-right
- `inline` — renders in normal page flow, wherever the site places a slot (see below)
- `hero` — centered modal with a dimmed backdrop

**If you want the `inline` style available, add one empty div where it should appear**,
anywhere in the page (e.g. above a contact form, mid-article):

```html
<div id="cmd-banner-slot"></div>
```

This div has no visible footprint of its own. If `inline` is never used, or the banner
is off, it stays empty and invisible — there is no placeholder box, broken image, or
layout shift to worry about. It is safe (and recommended) to include this div on every
new site by default, whether or not `inline` will be used immediately — it costs
nothing to have it there unused.

**CLS rule, non-negotiable: never place `#cmd-banner-slot` above the hero / above the
fold.** `bar` and `card` styles are always safe (they're fixed/overlay positioned, no
layout shift regardless of where the script tag sits). `inline`, by contrast, injects
real content into normal page flow — placed high on the page, it can push everything
below it down after the page has already painted, which is exactly what Core Web
Vitals' CLS metric penalizes. Put the slot below the hero section only.

Do not build anything else for the banner — no fetch logic, no polling, no error
handling. The script handles all of that, including doing nothing at all if FlowCMD is
unreachable.

## Contact info single source of truth (phone / contact email)

Any element with a `data-cmd-contact` attribute gets its text (and, for links with no
`href` yet, its `tel:`/`mailto:` link) filled in automatically by the same
`cmd-banner.js` script — no second script tag needed. Supported field names:

```html
<a data-cmd-contact="phone">01234 567890</a>
<a data-cmd-contact="contactEmail">hello@example.com</a>
```

Put real, correct fallback text/links inside these elements as normal markup. If
FlowCMD is unreachable, or this site has no phone/contact email set, the fallback you
wrote stays exactly as-is (fail open) — so the fallback must always be a value you're
comfortable shipping on its own.

**Important limitation, by design:** this fill happens client-side, after the page's
initial HTML loads. That's fine for text a visitor clicks (a phone link in a header,
a footer contact line) but it is **not** a substitute for real server-rendered contact
info where a search crawler or an above-the-fold LCP element needs the final value
present in the initial HTML — using `data-cmd-contact` there would cause the no-JS/
crawler-seen value to be whatever static fallback you wrote, not FlowCMD's live value,
and could cause a layout shift if the fallback's length differs noticeably from the
real value. For that heavier case, a real per-site server-side fetch against
`/api/public/site-info` at render/build time is still the correct approach — this
endpoint is public today (see below); only the *client-side convenience path* is new.

**Lead-delivery email is never exposed here or anywhere public** — it is configured in
FlowCMD only for the dashboard's own internal use (e.g. routing form submissions), and
deliberately has no public read path.

## Sitewide redirects

FlowCMD can hold a site's redirect rules (old path → new path or URL, 301 or 302) so
they can be added/edited without a code change or redeploy. The underlying contract is
a public, no-auth, read-only lookup:

```
GET /api/public/redirect?domain=example.com&path=/old-page
```

Always returns `200` with one of:

```json
{"redirect": false}
{"redirect": true, "to": "/new-page", "statusCode": 301}
```

`path` is matched exactly (lowercase, trailing slash ignored) against the site's
configured redirects. A paused Site (`status` not Active), a disabled redirect, or no
matching `fromPath` all return `{"redirect": false}` — same fail-open principle as
everything else here.

**If your site runs as a live Next.js server** (middleware/`proxy.ts` capable — this is
*not* true for a statically-exported site, see caution below), copy this file verbatim
as your `src/proxy.ts`, pointed at your own internal origin:

```ts
import { NextRequest, NextResponse } from 'next/server'

const INTERNAL_APP_ORIGIN = process.env.INTERNAL_APP_URL ?? 'http://127.0.0.1:3000'

function requestDomain(request: NextRequest): string {
  // Do NOT use request.nextUrl.hostname here — it resolves to this app's own
  // bind host ("localhost") unless your reverse proxy sets X-Forwarded-Host,
  // which most Nginx/Caddy configs omit by default. The plain Host header is
  // always present per HTTP/1.1 and is the reliable source. (This cost real
  // debugging time on the FlowCMD pilot itself — redirects silently never
  // matched until this fix, because every lookup queried domain=localhost.)
  const host = request.headers.get('host') ?? request.nextUrl.hostname
  return host.split(':')[0]
}

export async function proxy(request: NextRequest) {
  try {
    const lookupUrl = new URL('/api/public/redirect', INTERNAL_APP_ORIGIN)
    lookupUrl.searchParams.set('domain', requestDomain(request))
    lookupUrl.searchParams.set('path', request.nextUrl.pathname)

    const res = await fetch(lookupUrl, { signal: AbortSignal.timeout(2000) })
    if (!res.ok) return NextResponse.next()

    const data = await res.json()
    if (data?.redirect && typeof data.to === 'string') {
      return NextResponse.redirect(new URL(data.to, request.url), data.statusCode || 301)
    }
  } catch {
    // Fail open.
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!api|admin|_next/static|_next/image|favicon.ico|cmd-banner.js).*)'],
}
```

Note this always fetches its **own** origin (`INTERNAL_APP_ORIGIN`), never one derived
from the incoming request — deriving the fetch destination from the client's Host
header is an SSRF hole (a spoofed Host could point your server at an internal address).
The `domain` query param is still taken from the request on purpose; only the network
destination of the fetch itself must stay pinned.

**Caution if your site is statically exported (no live Next.js server, e.g. Nginx
serving a build's `out/` directory directly):** the pattern above does not apply —
there is no middleware layer to run it in. This covers the real portfolio sites
(peptides-uk.org, trustlypharma.uk, and the staged alderton/cavendish copies), which
all build via `output: 'export'` and are served as plain static files.

For that case, the bulk-list endpoint below is what a build-time sync script consumes
to regenerate an Nginx redirect-rules file (one `return <code> <toUrl>;` per entry):

```
GET /api/public/site-redirects?domain=example.com
```

Always returns `200` with the full set of currently-enabled redirects for that domain
(empty array if the site is unknown, paused, or has none):

```json
{"redirects": [{"fromPath": "/old-page", "toUrl": "/new-page", "statusCode": 301}]}
```

**Security note:** `fromPath`/`toUrl` values ultimately get written verbatim into a
live Nginx config file by the static-site sync script (see below). FlowCMD's
`Redirects` collection rejects any character with special meaning in Nginx config at
save time (`;`, `$`, quotes, braces, `#` — see `SAFE_VALUE_PATTERN` in
`src/collections/Redirects.ts`), and the sync script independently re-checks the same
rule plus a strict allow-list for `statusCode` right before writing — never trust a
single upstream validation layer when the output lands in a live server config.

**Current status, honestly: this is built and live**, for static-site redirects,
static-site robots.txt/llms.txt, and the contact-info generated file. The actual
script is `ops/vps-sync/flowcmd-sync.py` in this repo, deployed on the Client VPS at
`/srv/cmd/sync/flowcmd-sync.py`, run by cron every 3 minutes (`/etc/cron.d/flowcmd-sync`,
logs to `/var/log/flowcmd-sync.log`). It's idempotent and fail-open (a fetch error for
one site just skips that site that run, logged to stderr, and never touches anything).
Currently wired for `peptides-uk.org` (redirects + robots.txt/llms.txt + the contact-info
generated file) and `trustlypharma.uk` (redirects only — it has no contact info field in
its codebase).

**2026-12-09 correction:** this script used to also run `npm run build` + `rsync -a
--delete` straight into the live root after a contact-info change — removed once
`peptides-uk.org`'s real deploy moved to a separate, external pipeline (timestamped
releases under `/var/www/sites/peptides-uk/releases/`, `current/` symlink-swapped
onto the live one) this script has no visibility into; running our own build in its
source checkout, or `rsync --delete`-ing straight into whatever release `current`
points at, would race that pipeline. The generated contact file is still written (to
`src_dir`, for that pipeline's own next build to pick up), and robots.txt/llms.txt are
still written straight into `deploy_dir` (the live root, reached through the `current`
symlink) every run — those two never depended on `rebuild_and_deploy` conceptually,
they just hadn't been separated from it yet. If a future `BUILD_SITES` entry is a site
with no such external pipeline of its own, it would need an explicit rebuild+deploy
step again — don't assume this script still has one.

The staged `aldertonfamilymediation`/`cavendishfamilymediation` copies on
the same VPS are deliberately **not** in this script yet — their production DNS still
points at cPanel/FTPS shared hosting, not this VPS; wiring them in before the DNS
cutover would sync a site nobody is actually looking at. See
`ops/vps-sync/README.md` for the add-a-new-site steps and two real gotchas hit while
building this: Certbot renewal silently restructuring an Nginx vhost file (always
verify via `nginx -T`, not a plain `cat` of `sites-available/`), and Cloudflare's bot
mitigation 403-ing the default Python `urllib` User-Agent on any server-side caller of
these `/api/public/*` endpoints (send a real browser-like UA, not just for this
script — the same 403 will hit **any** third-party server-side integration, not just
this one).

## robots.txt / llms.txt

A Site's SEO tab in FlowCMD can hold custom `robotsTxt`/`llmsTxt` content, exposed on
the same public endpoint contact info already uses:

```
GET /api/public/site-info?domain=example.com
```

```json
{"found": true, "phone": "...", "contactEmail": "...", "robotsTxt": "...", "llmsTxt": "..."}
```

Both fields are blank by default, meaning "leave this site's own default file alone" —
they're only present in the response when FlowCMD actually has content configured.

**For a live Next.js server:** serve them from a route handler (`src/app/robots.txt/
route.ts`, `src/app/llms.txt/route.ts`) that fetches `/api/public/site-info` and falls
back to the site's own static default when the field is absent — same fail-open shape
as the redirect proxy above.

**For a statically-exported site already in `ops/vps-sync/flowcmd-sync.py`'s
`BUILD_SITES` list** (currently only `peptides-uk.org`): already fully wired and
confirmed live (2026-12-09), no per-site code needed. The sync script writes
`robots.txt`/`llms.txt` straight into the deployed static root (`deploy_dir`) on
every run, unconditionally — not gated on a changed-since-last-sync check, since
nothing left in this script rebuilds the site afterward to reapply them; each write
is skipped (and logged nowhere) when the file already matches, so a no-op run stays
quiet. A site that's only in `REDIRECT_ONLY_SITES` (currently `trustlypharma.uk`) has
no known deploy path recorded in that script, so this isn't available for it yet —
see `ops/vps-sync/README.md`.

## Analytics (traffic tracking)

Live today. One aggregated daily counter per site — no per-visitor tracking, no
cookies, no IP storage. The `cmd-banner.js` script you already added for the banner
does this automatically once loaded; there is nothing extra to wire up for a site
already using that script tag. It fires two fail-open, no-auth beacons via
`navigator.sendBeacon` (falling back to a plain `fetch` if unavailable):

```
POST /api/public/analytics/pageview   { "domain": "example.com" }
POST /api/public/analytics/click      { "domain": "example.com", "type": "phone" }
```

Both always respond `{"ok": true}` regardless of whether the domain is known — this
is a fire-and-forget beacon, never something a real visitor's page should wait on or
be blocked by. The click endpoint only increments a counter for `type: "phone"`
today; any other `type` value is accepted and silently ignored.

If you're hand-rolling an integration without `cmd-banner.js` (not recommended —
just use the script), call `trackPageview()` once per page load and wire a click
listener on phone-number links yourself; see `public/cmd-banner.js` in this repo for
the exact reference implementation (`trackPageview`/`trackPhoneClicks`).

## Leads (contact-form submissions)

Live today, wired on peptides-uk.org and trustlypharma.uk. **This is the one public
endpoint in the whole system that deliberately does NOT fail open** — unlike every
other integration documented above, a real visitor submitting a real enquiry deserves
an honest success/failure response, not a silently-swallowed error.

```
POST /api/public/leads/submit
{ "domain": "example.com", "name": "...", "email": "...", "message": "..." }
```

- `200 {"ok": true}` — the lead is safely stored. This is returned even if the
  internal email notification to the site's Lead-delivery address fails; that failure
  is an internal reliability concern (visible as `emailSent: false` in the FlowCMD
  admin), never something that should make a real visitor's submission look like it
  failed.
- `400` — missing/invalid `domain`, `name`, `email`, or `message`. Show the visitor a
  real error and let them retry.
- `404` — unknown domain, or the Site's `status` is not Active. Same as above: a real
  error, not a silent swallow, since an enquiry genuinely did not get delivered.

Wiring a real contact form in to this is a straight swap of whatever fake
"success" simulation (`setTimeout` + a fake ticket ID) a template may already have:
call this endpoint for real, keep showing a ticket/confirmation UI only after a `200`
comes back, and surface the actual error text on `400`/`404` instead of always
pretending success.

**Fold any extra form fields into `message` rather than dropping them** — the Leads
collection only has `name`/`email`/`message`; a richer form (subject line, category,
institution, etc.) should compose all of that into one well-labeled `message` string
server-side so nothing the visitor typed is lost.

Set the Site's **Lead email** field in FlowCMD admin to an address that should
receive a notification for every new submission to that site; leave it blank and
submissions are still safely stored, just never emailed anywhere.

## Registering the site (one-time, per site)

In FlowCMD admin → Sites → create a new Site with the site's real domain and
`status: Active`. Saving it automatically creates a linked (initially disabled) Banner
— open that Banner, fill it in, and flip it on when ready. Fill in Phone / Contact
Email on the Site itself if this site will use the `data-cmd-contact` auto-fill above.
The Site's edit screen shows the exact embed snippet, a "Check banner status" button,
and a "Check site health" button (confirms the live site actually responds over HTTP,
for whoever's on call). "Check banner status" reports, in plain language, whether the
site is found, whether a banner is enabled, and whether the site's own status is
Active or Paused (a Paused site shows nothing — no banner, no contact-info fill —
regardless of what's configured; this is a second, independent kill switch, useful for
"temporarily pull everything for this one site" without touching its content).

## What is NOT live yet — do not build against these

The items below are planned (Phase 1) but not implemented. Do not have a coding agent
build a site that *assumes* these exist — nothing will respond yet, and because this
system fails open, a missing integration will silently do nothing rather than error,
which can hide a mistake. This file will be updated the day each ships; check for a
newer version before relying on any of them.

- **Static-site sync extended to alderton/cavendish** — the sync mechanism itself is
  live (see above); these two sites are just not in its site list yet, deliberately,
  pending their DNS cutover from cPanel/FTPS to this VPS.

Sitewide redirects, contact-info sync for statically-exported sites, Analytics, and
Leads (all previously listed here as not-yet-built) are now all live — see their
sections above for current, accurate status.

**Known gap, as of 2026-12-08: the `cmd-banner.js` script tag itself is not actually
installed on peptides-uk.org or trustlypharma.uk yet.** Both sites have working
Redirects sync and a real, live Leads-wired contact form (that integration is a direct
`fetch` call, independent of the embed script), but neither has the one script tag
from "What's live today" above added to its page template — so Banners and Analytics
are fully built and live-capable, but not yet switched on for either site. Adding that
one line is all that remains.

## No hardcoding: use an env var, not a literal, for the FlowCMD host

Every example above shows `https://swanmediation.online` as a literal for clarity, but
a real site's own source should never bake that string in directly — if FlowCMD ever
moves host, every site needs a code change and redeploy instead of one config update.
Define it once per site as a build-time env var (e.g. `NEXT_PUBLIC_FLOWCMD_HOST`) and
reference that everywhere the host is needed: the banner script `src`, the Leads
`fetch` URL, anything else. `peptides-uk.org` and `trustlypharma.uk` currently hardcode
`FLOWCMD_LEADS_ENDPOINT` as a literal string in their contact page source — this is a
known, flagged violation of this rule, to fix the next time either site's contact page
is touched, not urgent enough on its own to justify a standalone deploy.

## Changing the FlowCMD host (domain swap plan)

`swanmediation.online` is a **temporary testing domain only**. FlowCMD will move to a
real production domain before full rollout, and may move again after that. This is the
complete checklist for that swap — nothing above assumes the domain is permanent, but
this section is where every place it's actually written down lives, so the swap is a
known, bounded list rather than a search-and-hope.

1. **`NEXT_PUBLIC_SERVER_URL`** in the VPS `.env` — used to build invite-email links.
   Update to the new `https://` origin and redeploy (`docker compose up -d
   --force-recreate app` is enough; no rebuild needed for an env-only change).
2. **Nginx `server_name` + TLS cert** — the vhost currently matches
   `swanmediation.online www.swanmediation.online *.swanmediation.online`. Add the new
   domain's server block (or rename this one) and run Certbot for it before cutting
   DNS over, so the cert is ready the moment traffic arrives.
3. **DNS** — point the new domain's A/AAAA record at the Client VPS
   (129.121.94.176). Do this last, after steps 1–2 are confirmed working by IP/Host
   header, to avoid a window where the new domain resolves but nothing is configured
   for it yet.
4. **Every bound site's `cmd-banner.js` script tag** — each real site currently points
   this at `https://swanmediation.online/cmd-banner.js` (or proxies it, per the
   "recommended" pattern above). This is the one piece that lives outside this repo
   entirely, on each site's own codebase — it must be updated per-site, it will not
   follow automatically. This is exactly the scenario the "No hardcoding" rule below
   exists for: a site built against an env var needs one value changed; a site that
   hardcoded the literal needs a code change and redeploy.
5. **`FLOWCMD_LEADS_ENDPOINT`** — already flagged below as hardcoded on
   `peptides-uk.org`/`trustlypharma.uk` instead of env-var-driven. A domain swap is the
   second reason (after the original rule violation) to fix this on both sites rather
   than let it compound.
6. **Error tracking (`GLITCHTIP_DSN`)** — currently ingests at
   `errors.swanmediation.online`, a separate self-hosted service from FlowCMD itself.
   Confirm whether this moves with FlowCMD's domain or stays independent before
   assuming either way.

**Until all of the above is intentionally done, keep building and testing against
`swanmediation.online` as normal** — every doc section above is accurate for it today,
and nothing about the eventual domain swap blocks binding real sites to it now.

## Outstanding work on existing sites (as of 2026-12-09)

For whoever is picking up `peptides-uk.org` / `trustlypharma.uk` next, in priority
order:

1. **Add the `cmd-banner.js` script tag** (see "What's live today" above) to both
   sites' base layout. This alone turns on Banners and Analytics for both — nothing
   else is required for either feature.
2. **Add `data-cmd-contact="phone"` / `data-cmd-contact="contactEmail"`** to real
   elements on both sites, with real fallback content, if/where a phone number or
   contact email should appear. Neither site has any of these yet, so even once the
   script is installed, there is nothing yet for it to fill in.
3. **Replace the hardcoded `FLOWCMD_LEADS_ENDPOINT` literal** in both sites' contact
   page with an env-var-driven value, per the rule above.

None of this is being done from the FlowCMD side — this file is the complete, current
spec for it, kept in sync here specifically so it can be picked up independently.

## Summary for a coding agent building a brand-new site today

1. Add the `cmd-banner.js` script tag to the base layout, before `</body>`.
2. Add the empty `#cmd-banner-slot` div somewhere sensible in the main layout, by
   default, even if unused initially.
3. If this site will show a phone number or contact email anywhere non-critical to SEO
   (a header link, a footer line), add `data-cmd-contact="phone"` /
   `data-cmd-contact="contactEmail"` to those elements, with real fallback content.
4. Tell whoever owns FlowCMD the site's exact domain so a Site record can be created
   for it. Until that Site record exists, the script is inert and harmless.
5. Analytics requires no extra work beyond step 1 — the same script tag reports page
   views and phone-link clicks automatically.
6. If this site has a real contact form, wire its submit handler to
   `POST /api/public/leads/submit` (see "Leads" above) instead of any placeholder
   success simulation, and ask FlowCMD's owner to set a Lead email on the Site.
