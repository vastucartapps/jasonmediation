# UI/UX & Design System: Eliminating the "Generic AI Slop" Look

> **PRIMARY OBJECTIVE**: Build interfaces that exude human craftsmanship, visual hierarchy, authoritative credibility, and flawless responsiveness. Never produce generic, cookie-cutter AI templates.
> **LAST UPDATED**: November 30, 2026 - Enterprise Production Standard

---

## 1. Why Clients Hate "AI-Generated" Designs & How We Fix It

Clients and users intuitively recognize low-effort AI web designs because they exhibit distinct anti-patterns:
- **The Empty Hero Void**: A centered H1 floating in a massive, bland gray or white rectangle with no depth, no texture, and no visual anchor.
- **The Monotonous Color Palette**: Every element is the same flat shade of blue or purple with no contrast dynamics.
- **The Dense Wall of Text**: Paragraph after paragraph of unstyled, unformatted body copy with zero scannability.
- **Broken Empty Placeholders**: Gray boxes where images should be, undefined numbers in process steps, and empty accordion triggers.
- **Careless Mobile Overflow & Horizontal Scrolling**: Broken tables running off the screen, non-wrapping pills, negative margins pushing beyond the viewport, and microscopic touch targets.
- **The Tailwind CSS Purge Catastrophe**: Misconfigured Tailwind content globs causing 90% of styling to be stripped, producing an ugly 4KB unstyled skeleton.

---

## 2. Inviolable Rule: Zero Horizontal Scrolling (`scrollWidth <= clientWidth`)

Horizontal scrolling on mobile devices is the #1 complaint from clients and causes instant mobile UX penalties in Google Search Console:

```mermaid
graph TD
    A["Zero Horizontal Scroll Mandate"] --> B["1. Body & HTML Shell: overflow-x-hidden"]
    A --> C["2. Container Sizing: w-full max-w-* (Never fixed px)"]
    A --> D["3. Responsive Tables: overflow-x-auto wrapper"]
    A --> E["4. Pill / Badge Groups: flex-wrap gap-2"]
    A --> F["5. Safe Negative Margins: Contain inside relative parent"]
    A --> G["6. Pre / Code Blocks: overflow-x-auto break-words"]
```

### The 6 Mandatory Responsive Architecture Rules:

1. **Root Viewport Containment**:
   - In `globals.css` or layout root:
     ```css
     html, body {
       max-width: 100vw;
       overflow-x: hidden;
       position: relative;
     }
     ```
   - Never place `overflow-x: hidden` solely on an inner div while allowing `<body>` to bleed out.

2. **Container Widths**:
   - **NEVER** use fixed pixel widths on layout wrappers (e.g. `w-[750px]`, `min-w-[600px]`, `width: 900px`).
   - **ALWAYS** use fluid fluid percentage widths bounded by max-width constraints:
     ```tsx
     // ❌ WRONG (Crashes on mobile < 600px):
     <div className="w-[600px] mx-auto">...</div>

     // ✅ CORRECT:
     <div className="w-full max-w-2xl mx-auto px-4 sm:px-6">...</div>
     ```

3. **Tables Wrapped in Scroll Containers**:
   - Every semantic `<table>` element **MUST** be wrapped in an explicit responsive container:
     ```tsx
     <div className="w-full overflow-x-auto my-6 border border-slate-200 rounded-xl shadow-xs">
       <table className="w-full text-left text-sm text-slate-700">
         ...
       </table>
     </div>
     ```

4. **Tags, Pills, and Badges Must Wrap**:
   - Any collection of badges, service pills, or filter tags must include `flex-wrap`:
     ```tsx
     // ❌ WRONG (Pushes past right edge of iPhone screens):
     <div className="flex gap-2">...</div>

     // ✅ CORRECT:
     <div className="flex flex-wrap gap-2 items-center">...</div>
     ```

5. **Safe Negative Margins**:
   - When using negative horizontal margins (e.g., `-mx-4 sm:-mx-6` to make mobile banners bleed to the viewport edge), the parent container must enforce overflow isolation:
     ```tsx
     <div className="relative overflow-hidden w-full">
       <div className="-mx-4 sm:mx-0 p-4">...</div>
     </div>
     ```

6. **Preformatted & Code Elements**:
   - Any `<pre>` or `<code>` block displaying formulas, citations, or data snippets must include:
     ```css
     overflow-x: auto;
     white-space: pre-wrap;
     word-break: break-word;
     ```

---

## 3. Tailwind CSS Purge Protection (>40 KB Bundle Standard)

A recurring catastrophic error occurs when Tailwind scans only local `./src` files but forgets shared packages (such as `@mediation/core` or components in `packages/core`). When this happens:
- Tailwind purges 90% of the utility classes used by imported components.
- The compiled CSS bundle drops from **65 KB down to 4 KB**.
- Buttons lose padding, grids collapse into vertical stacks, colors turn to black-and-white, and the entire layout breaks.

### Mandatory `tailwind.config.ts` Configuration:
```typescript
import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    // CRITICAL: Must include monorepo shared packages:
    '../../packages/core/src/**/*.{js,ts,jsx,tsx,mdx}',
    '../core/src/**/*.{js,ts,jsx,tsx,mdx}',
    './node_modules/@mediation/core/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: '#0B192C',
          secondary: '#1E3E62',
          accent: '#D4AF37',
        },
      },
    },
  },
  plugins: [],
};

export default config;
```

### Automated Gatekeeper Bundle Check:
Before authorizing any build, verify the compiled CSS bundle size:
```bash
find out/_next/static/css -name "*.css" -exec ls -lh {} +
```
- **If CSS size < 40 KB**: The build is **BROKEN** due to class purging. Do not deploy! Check `tailwind.config.ts` content paths.
- **If CSS size >= 40 KB**: Tailwind classes are successfully preserved.

---

## 4. Typography Token Standards

Every site must feature an **authoritative typographic pairing** that separates editorial dignity from functional interface elements:

```mermaid
graph LR
    H["Headings (Editorial / Authority)<br/>Playfair Display / Plus Jakarta Sans / Merriweather"]
    B["Body & Interface (Precision / Readability)<br/>Inter / Outfit / Plus Jakarta Sans"]
    H --> S["Golden Ratio Scale: 1.25 - 1.33<br/>H1: 2.75rem - 3.75rem<br/>H2: 1.875rem - 2.25rem<br/>Body: 1rem - 1.125rem"]
```

### Typographic Hierarchy Rules:
- **Heading Line Height**: Tight line height for titles (`leading-tight` or `leading-[1.15]`). Headings must never feel loose or disconnected.
- **Body Line Height**: Generous line height for reading comfort (`leading-relaxed` or `leading-[1.7]`).
- **Heading Hierarchy**:
  - `H1`: Exactly one per page. Bold, expressive, containing the primary service and geo-target.
  - `H2`: Clear section anchors. Accompanied by section badges or eyebrow pills.
  - `H3`: Sub-points and component cards. Never skip levels (no jumping from `H1` directly to `H3`).

---

## 5. High-Contrast Color System & Accessibility (WCAG 4.5:1+)

Every palette must pass **WCAG AA (4.5:1) for body text and 3:1 for large text**:

### Palette Structure:
1. **Dominant Canvas Background**:
   - *Light Theme*: Crisp warm slate/zinc (`bg-slate-50` or `bg-zinc-50`), with pure white cards (`bg-white`).
   - *Dark Theme*: Deep rich obsidian (`bg-slate-950` or `bg-zinc-950`), with subtle charcoal cards (`bg-zinc-900/80`).
2. **Primary Brand Accent (40% Weight)**:
   - Deep Royal Navy (`#0B192C` / `#1E3E62`), Forest Emerald (`#064E3B` / `#047857`), or Surgical Steel (`#1E293B`).
3. **High-Contrast Call-to-Action Color (10% Weight)**:
   - Gold / Amber (`#D4AF37` / `#D97706`), Radiant Emerald (`#10B981`), or Vivid Royal Blue (`#256FDC`).
   - Must contrast strongly against both background cards and text.

---

## 6. Opening Text & Summary Formatting (The Anti-Wall-of-Text Rule)

Never present opening summaries as dense, gray blocks of text. Transform them into **Structured Executive Summary Cards**:

```html
<!-- Example of High-Scannability Executive Summary Card -->
<div class="rounded-2xl p-6 sm:p-8 bg-amber-50/70 border-2 border-amber-200 dark:bg-zinc-900 dark:border-zinc-800 shadow-sm my-8">
  <div class="flex items-start gap-4">
    <div class="w-10 h-10 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center shrink-0 font-bold">
      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>
    </div>
    <div class="space-y-4 w-full">
      <div class="flex items-center gap-2">
        <span class="px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider bg-amber-500/20 text-amber-900 dark:text-amber-300">
          Executive Summary &amp; Legal Framework
        </span>
      </div>
      
      <p class="text-slate-900 dark:text-zinc-100 text-base leading-relaxed font-medium">
        Under <strong>Family Procedure Rules Part 3 (amended 29 April 2024)</strong>, court proceedings for child arrangements 
        or financial remedy require prior attendance at a <strong>Mediation Information and Assessment Meeting (MIAM)</strong>. 
        Alderton Family Mediation provides accredited online MIAMs within <strong>24 to 48 hours</strong> with fast-track Form C100/Form A signing.
      </p>

      <!-- Numbered Empirical Finding Badges -->
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
        <div class="flex items-start gap-2.5 bg-white dark:bg-zinc-950 p-3 rounded-xl border border-amber-100 dark:border-zinc-800">
          <span class="text-xs font-bold text-amber-600 dark:text-amber-400 font-mono">01.</span>
          <p class="text-xs text-slate-700 dark:text-zinc-300">
            <strong class="text-slate-900 dark:text-white">FMC ACCREDITATION:</strong> Conducted exclusively by FMCA-registered mediators.
          </p>
        </div>
        <div class="flex items-start gap-2.5 bg-white dark:bg-zinc-950 p-3 rounded-xl border border-amber-100 dark:border-zinc-800">
          <span class="text-xs font-bold text-amber-600 dark:text-amber-400 font-mono">02.</span>
          <p class="text-xs text-slate-700 dark:text-zinc-300">
            <strong class="text-slate-900 dark:text-white">CERTIFICATE VALIDITY:</strong> Signed MIAM certificates remain legally valid for exactly 4 months.
          </p>
        </div>
      </div>
    </div>
  </div>
</div>
```

---

## 7. Form Controls & Accessibility (Zero Unlabeled Inputs)

Every input, select, and textarea element **MUST** have an explicit `<label htmlFor="...">` to satisfy Core Web Vitals accessibility audits:

```tsx
// ❌ WRONG (Fails Lighthouse Accessibility & triggers Ahrefs warnings):
<input type="text" placeholder="Enter your Postcode" className="..." />

// ✅ CORRECT:
<div className="space-y-1.5">
  <label htmlFor="user-postcode" className="block text-xs font-semibold text-slate-700 dark:text-zinc-300">
    Your Local Postcode <span className="text-red-500">*</span>
  </label>
  <input
    id="user-postcode"
    name="postcode"
    type="text"
    required
    placeholder="e.g. LE1 5QQ"
    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-sm focus:ring-2 focus:ring-amber-500 focus:outline-hidden"
  />
</div>
```

---

## 8. Defending Against UI Placeholder & Data Key Errors

### A. The Image Rendering Defense
Never allow empty image slots. Always use defensive fallbacks and explicit aspect ratios:
```tsx
const heroImage = post.image || '/images/hero-mediation.webp';
const imageAlt = post.imageAlt || `${post.title} - FMC Accredited Family Mediation`;

<Image
  src={heroImage}
  alt={imageAlt}
  width={1200}
  height={675}
  className="w-full h-auto aspect-video object-cover rounded-2xl"
  priority={isAboveTheFold}
/>
```

### B. The FAQ Key Defense
Never assume data keys are uniform. Support both standard and abbreviated keys:
```tsx
{faqs.map((faq, idx) => {
  const question = faq.question || faq.q || 'Frequently Asked Question';
  const answer = faq.answer || faq.a || 'Contact our accredited team for detailed guidance.';
  return (
    <div key={idx} className="border-b border-slate-200 py-4">
      <h3 className="font-bold text-base text-slate-900">{question}</h3>
      <p className="text-sm text-slate-600 mt-1 leading-relaxed">{answer}</p>
    </div>
  );
})}
```

### C. Touch Target Dimensions
All buttons, links, and form selectors must have a minimum clickable height of **44px to 48px** on mobile viewports to prevent "Tap targets are not sized appropriately" warnings.
