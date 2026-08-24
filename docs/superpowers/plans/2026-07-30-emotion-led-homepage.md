# Emotion-led Homepage Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Implement the selected emotion-led Keepsake homepage while preserving authentic catalog imagery and existing commerce behavior.

**Architecture:** `app/page.tsx` continues fetching the existing product API. A pure selector in `lib/homepage.ts` maps the four editorial paths to their first authentic catalog image; global CSS provides the responsive editorial composition.

**Tech Stack:** Next.js 15, React 19, TypeScript, Tailwind CSS v4, Framer Motion 11, Node test runner.

---

### Task 1: Deterministic image selection

**Files:**
- Create: `lib/homepage.ts`
- Create: `lib/homepage.test.ts`
- Modify: `package.json`

- [x] **Step 1: Write the failing test**

```ts
import test from "node:test";
import assert from "node:assert/strict";
import { getGiftPaths } from "./homepage";

test("returns the four selected category slugs", () => {
  const result = getGiftPaths([{ categorySlug: "custom-jewelry", images: ["https://cdn.shopify.com/a.jpg"] }] as never[]);
  assert.deepEqual(result.map((item) => item.slug), ["custom-jewelry", "accessories", "home-decor", "photo-gifts"]);
  assert.equal(result[0].image, "https://cdn.shopify.com/a.jpg");
});
```

- [ ] **Step 2: Verify the test fails**

Run: `node --import tsx --test lib/homepage.test.ts`

Expected: FAIL because `lib/homepage.ts` is absent.

- [x] **Step 3: Add the minimal test support and selector**

Run: `npm install -D tsx`

Add to `package.json` scripts: `"test": "node --import tsx --test lib/**/*.test.ts"`.

Create `lib/homepage.ts`:

```ts
type GiftProduct = { categorySlug: string; images: string[] };
const definitions = [
  { slug: "custom-jewelry", label: "For her", alt: "Personalized custom jewelry" },
  { slug: "accessories", label: "For him", alt: "Monogrammed accessories" },
  { slug: "home-decor", label: "For home", alt: "Custom home decor" },
  { slug: "photo-gifts", label: "For the story", alt: "Personalized photo gifts" },
] as const;
export function getGiftPaths(products: GiftProduct[]) {
  return definitions.map((definition) => ({ ...definition, image: products.find((product) => product.categorySlug === definition.slug)?.images[0] ?? "" }));
}
```

- [x] **Step 4: Verify the selector**

Run: `npm test -- --test-name-pattern="returns the four"`

Expected: PASS with one test.

- [ ] **Step 5: Commit when Git is available**

Run: `git add package.json package-lock.json lib/homepage.ts lib/homepage.test.ts && git commit -m "test: add homepage gift path selectors"`

### Task 2: Implement the selected editorial composition

**Files:**
- Modify: `app/page.tsx`
- Modify: `app/globals.css`

- [x] **Step 1: Wire the real catalog paths**

Import `getGiftPaths` in `app/page.tsx`, then add:

```ts
const giftPaths = useMemo(() => getGiftPaths(products), [products]);
```

Remove the homepage-only static image constants and `categoryImages`. Do not add fallback stock, generated, or placeholder product imagery.

- [x] **Step 2: Replace the hero and category grid**

Create one `gift-hero` section with the exact heading `What do you want them to feel?`, `Build a gift around a moment` as a link to `/shop`, and four `Link` elements derived from `giftPaths`, each using `/shop?cat=${path.slug}`. Each link must render its `img` only when `path.image` is non-empty, use `path.alt`, and render `path.label` and `ArrowRight` over the image.

Immediately after, create a light divider section with the exact heading `By feeling, not by filter.` and a `/shop` text link. Preserve the existing featured-products fetch, `ProductCard` quick-add path, guide, proof, and newsletter sections; rename only the featured heading to `Keepsakes to make your own`.

- [x] **Step 3: Add the responsive CSS contract**

Append the following base rules to `app/globals.css`:

```css
.eyebrow { color: var(--accent); font-size: .69rem; font-weight: 600; letter-spacing: .18em; text-transform: uppercase; }
.gift-hero { background: var(--bg); }
.gift-question { max-width: 11ch; color: var(--text); font-size: clamp(4rem, 10vw, 10.5rem); font-weight: 500; letter-spacing: -.065em; line-height: .79; }
.gift-question em { color: var(--accent-soft); font-weight: 500; }
.gift-paths { display: grid; gap: 1.25rem; grid-template-columns: repeat(2, minmax(0, 1fr)); }
.gift-path { min-height: 17rem; overflow: hidden; position: relative; display: block; background: var(--bg-secondary); }
.gift-path-image { inset: 0; height: 100%; object-fit: cover; position: absolute; transition: transform .7s var(--ease-smooth); width: 100%; }
.gift-path:hover .gift-path-image { transform: scale(1.04); }
.gift-path::after { background: linear-gradient(to top, rgba(45,31,45,.58), transparent 56%); content: ""; inset: 0; position: absolute; }
.gift-path-label { bottom: 1.25rem; color: #fff; display: flex; font-family: var(--font-display); font-size: 1.6rem; justify-content: space-between; left: 1.25rem; position: absolute; right: 1.25rem; z-index: 1; }
.gift-path-1 { border-radius: 48% 48% 13% 13% / 34% 34% 13% 13%; }
.gift-path-2 { border-radius: 35% 55% 20% 42% / 22% 46% 28% 38%; }
.gift-path-3 { border-radius: 46% 38% 42% 21% / 34% 32% 45% 28%; }
.gift-path-4 { border-radius: 56% 31% 50% 22% / 36% 42% 33% 26%; }
@media (min-width: 1024px) { .gift-paths { align-items: end; grid-template-columns: 1.1fr .9fr 1fr .9fr; } .gift-path-1 { min-height: 22rem; } .gift-path-2 { min-height: 17rem; } .gift-path-3 { min-height: 19rem; } .gift-path-4 { min-height: 16rem; } }
```

- [x] **Step 4: Verify code quality**

Run:

```bash
npm test
npm run lint
npx tsc --noEmit
npm run build
```

Expected: all commands exit 0.

- [ ] **Step 5: Commit when Git is available**

Run: `git add app/page.tsx app/globals.css && git commit -m "feat: redesign emotion-led homepage"`

### Task 3: Verify the live conversion path

**Files:**
- Modify: `docs/superpowers/plans/2026-07-30-emotion-led-homepage.md` (checkboxes only)

- [x] **Step 1: Start the clean development server**

Use the handoff sequence to stop the stale site process, delete only `nextjs/.next`, and start Next on port `3207`.

- [x] **Step 2: Verify HTTP responses with Node**

Run:

```bash
node -e "const http=require('http');for(const path of ['/','/shop','/shop?cat=custom-jewelry','/shop?cat=photo-gifts','/api/products?limit=4']){http.get({hostname:'127.0.0.1',port:3207,path},r=>console.log(path,r.statusCode)).on('error',e=>{console.error(e);process.exitCode=1})}"
```

Expected: each path reports `200`.

- [ ] **Step 3: Verify the visible journey**

At desktop and mobile widths, confirm the primary CTA goes to `/shop`, each editorial image path retains its matching `cat` query, an available product can be quick-added, and the centered cart dialog opens. Confirm no homepage text claims any return period except 7 days and that ratings or review counts are absent when reviews are empty.

- [ ] **Step 4: Record only completed work**

Check only steps that passed their associated command or inspection, leaving any unmet item unchecked.
