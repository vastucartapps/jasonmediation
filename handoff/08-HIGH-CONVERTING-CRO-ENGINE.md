# High-Converting CRO Engine & 3-Layer Anti-Spam Shield

> **THE CONVERSION REALITY**: Organic searchers and AI Overview readers have immediate intent and low attention spans. Your landing page must convert visitors into phone calls and lead form submissions within **5 seconds of arrival** while blocking 100% of automated spam bots.
> **LAST UPDATED**: November 30, 2026 - Enterprise Production Standard

---

## 1. The 4 Pillars of High-Velocity Lead Monetization

```mermaid
graph TD
    CRO["High-Converting CRO Engine"] --> P1["1. Persistent Mobile Sticky Bar<br/>Fixed bottom click-to-call + quote trigger"]
    CRO --> P2["2. 3-Step Low-Friction Funnel<br/>Low cognitive load micro-commitments"]
    CRO --> P3["3. Dynamic Local Area Codes<br/>Localized numbers (+34% connect rate)"]
    CRO --> P4["4. 3-Layer Anti-Spam Shield<br/>Honeypot, timing token, & .htaccess lock"]
```

---

## 2. Persistent Mobile Sticky Call Bar

On mobile viewports (`< 768px`), over **65% of all mediation and emergency conversions** happen via direct telephone calls. A fixed bottom bar ensures the conversion action is always accessible regardless of scroll depth:

### Blueprint:
- Fixed to viewport bottom: `fixed bottom-0 left-0 right-0 z-50`.
- Dual high-contrast buttons:
  - **Left (50% Width)**: `[ 📞 Call Dispatch: (XXX) XXX-XXXX ]` (High-contrast emerald or brand accent, direct `tel:` protocol).
  - **Right (50% Width)**: `[ ⚡ Book Fast Assessment ]` (Contrasting dark/gold button, smooth scrolls to `#lead-form`).

```tsx
'use client';

import React from 'react';
import { PhoneCall, Calendar } from 'lucide-react';

interface StickyBarProps {
  phone: string;
  formattedPhone: string;
}

export const MobileStickyCallBar: React.FC<StickyBarProps> = ({
  phone,
  formattedPhone,
}) => {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-white/95 dark:bg-zinc-950/95 backdrop-blur-md border-t border-slate-200 dark:border-zinc-800 p-2.5 sm:hidden shadow-2xl">
      <div className="grid grid-cols-2 gap-2">
        <a
          href={`tel:${phone}`}
          className="flex items-center justify-center gap-1.5 py-3 px-2 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs uppercase tracking-wider shadow-sm transition active:scale-98"
        >
          <PhoneCall className="w-4 h-4 shrink-0" />
          <span>Call Mediator</span>
        </a>
        <a
          href="#lead-form"
          className="flex items-center justify-center gap-1.5 py-3 px-2 rounded-xl bg-slate-900 dark:bg-zinc-800 hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-wider shadow-sm transition active:scale-98"
        >
          <Calendar className="w-4 h-4 text-amber-400 shrink-0" />
          <span>Book MIAM</span>
        </a>
      </div>
    </div>
  );
};
```

---

## 3. The 3-Layer Anti-Spam Shield (Zero Bot Submissions)

Unprotected web forms receive hundreds of automated spam submissions per week, polluting CRM pipelines and degrading server reputation. Every lead intake form must implement this 3-layer defensive shield:

```mermaid
graph TD
    Submission["Form Submission Attempt"] --> L1["Layer 1: Invisible Honeypot (_honey)"]
    L1 -->|Bot Filled Hidden Field| REJECT["403 Forbidden / Silent Drop"]
    L1 -->|Clean| L2["Layer 2: Timestamp Elapsed Guard (>2.5s)"]
    L2 -->|Submitted < 2.5s (Bot Speed)| REJECT
    L2 -->|Human Speed| L3["Layer 3: Referer & Origin Match Lock"]
    L3 -->|Direct Remote POST| REJECT
    L3 -->|Verified Origin| ACCEPT["Deliver Lead to CRM & WhatsApp/Email"]
```

### Layer 1: The Invisible Honeypot
Add an input that is invisible to human users via absolute off-screen positioning (never use `display: none` as smart bots detect it):
```tsx
<div className="opacity-0 absolute -left-[9999px] top-0 -z-50 select-none pointer-events-none" aria-hidden="true">
  <label htmlFor="hp_website_url">Do not fill this field</label>
  <input
    id="hp_website_url"
    type="text"
    name="website_url"
    tabIndex={-1}
    autoComplete="off"
    value={honeypot}
    onChange={(e) => setHoneypot(e.target.value)}
  />
</div>
```
If `website_url` contains any text on submission, immediately abort with a fake 200 success or silent discard.

### Layer 2: Client Submission Time Elapsed Token
Record the timestamp when the form mounted into the DOM. Bots submit forms within 100ms to 800ms of page download:
```tsx
const [renderTime] = useState(Date.now());

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  const elapsedSeconds = (Date.now() - renderTime) / 1000;
  if (elapsedSeconds < 2.5) {
    console.warn('Spam bot detected: submission too rapid.');
    return; // Silent reject
  }
  // Proceed with submission...
};
```

### Layer 3: Server-Level Direct POST Lock (`.htaccess` / Nginx)
Prevent external bot scripts from firing direct `POST` requests to server endpoints without visiting the website:
```apache
# In .htaccess:
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteCond %{REQUEST_METHOD} POST
  RewriteCond %{HTTP_REFERER} !^https://(www\.)?example\.com [NC]
  RewriteRule .* - [F,L]
</IfModule>
```

---

## 4. 3-Step Low-Friction Lead Qualification Funnel

Never present an intimidating 8-field static form upfront. Multi-step forms reduce cognitive friction by starting with low-commitment choices:

### Step 1: Dispute Nature & Urgency (Low Commitment)
- Large clickable radio cards (*"Child Arrangements / Parenting Rota"*, *"Financial Settlement & Divorce"*, *"Urgent Court Certification (Form C100)"*).
### Step 2: Location & Contact Timeline
- Regional County / Postcode selector (`pattern="[A-Za-z0-9\s]{5,8}"`).
- Preferred consultation window (*"Morning"*, *"Afternoon"*, *"Evening Video"*).
### Step 3: Contact Details & Confidentiality Confirmation
- Full Name, Telephone Number, and Email.
- Reassurance micro-copy: *"FMC Code of Practice strictly guarantees confidential handling. Your details are never shared with the other party prior to your consent."*
