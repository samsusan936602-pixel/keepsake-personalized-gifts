# TREVON MERCHANTS Site and Checkout Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Update the existing Next.js storefront to the TREVON MERCHANTS public identity, make every published product addable to cart, and add a payment-unavailable checkout step with no payment data collection.

**Architecture:** Keep the current client-side Zustand cart and existing page composition. Add one small catalog helper that selects a purchasable variant deterministically, use the shared `siteConfig` for all public identity and canonical URLs, and make the checkout state machine explicit with four labels and a non-interactive payment panel.

**Tech Stack:** Next.js 15, React 19, TypeScript, Zustand 5, Tailwind CSS v4, Node's built-in test runner with `tsx`.

---

## File map

- Create `lib/catalog/availability.ts`: deterministic default/purchasable variant selection.
- Create `lib/catalog/availability.test.ts`: unit coverage for available, unavailable, and missing-variant products.
- Modify `config/site.ts`: production company, URL, public support address, and legal name.
- Modify `app/layout.tsx`: derive metadata from `siteConfig`.
- Modify `app/robots.ts` and `app/sitemap.ts`: derive canonical URLs from `siteConfig.url`.
- Modify `components/layout/Header.tsx`, `components/layout/Footer.tsx`, `app/page.tsx`, and `app/about/page.tsx`: remove the old capitalized storefront identity and use the shared production name.
- Modify `components/product/ProductCard.tsx` and `app/product/[id]/page.tsx`: allow every published product/variant to add to cart and remove sold-out blocking caused only by source availability flags.
- Modify `app/checkout/page.tsx`: add the Payment step, disabled card area, accessible unavailable status, and disabled final order action.
- Modify `lib/store/auth.ts`: use `trevonmerchants-auth` instead of the old site-specific browser storage key.

The current physical address and phone values are not changed by this plan because the request supplied only the company name, domain, and support email. Do not invent replacements; flag them for a separate legal-content review before publishing if they are not authorized for production.

## Task 1: Add the catalog availability helper with tests

**Files:**

- Create: `lib/catalog/availability.ts`
- Create: `lib/catalog/availability.test.ts`

- [ ] **Step 1: Write the failing tests.**

```ts
import test from "node:test";
import assert from "node:assert/strict";
import { getPurchasableVariant } from "./availability";

test("prefers the first available variant", () => {
  const result = getPurchasableVariant({
    id: "ring-1",
    price: 40,
    variants: [
      { id: "v1", title: "Gold", price: 40, available: false },
      { id: "v2", title: "Silver", price: 42, available: true },
    ],
  });

  assert.deepEqual(result, { id: "v2", title: "Silver", price: 42, available: true });
});

test("falls back to the first source variant when all flags are false", () => {
  const result = getPurchasableVariant({
    id: "mug-1",
    price: 22,
    variants: [{ id: "v1", title: "White", price: 22, available: false }],
  });

  assert.deepEqual(result, { id: "v1", title: "White", price: 22, available: false });
});

test("creates a one-size variant when the source has no variants", () => {
  const result = getPurchasableVariant({ id: "gift-1", price: 18, variants: [] });

  assert.deepEqual(result, { id: "gift-1-default", title: "One Size", price: 18, available: true });
});
```

- [ ] **Step 2: Run the focused test and verify it fails.**

Run:

```powershell
node --import tsx --test lib/catalog/availability.test.ts
```

Expected: FAIL because `lib/catalog/availability.ts` does not exist.

- [ ] **Step 3: Implement the minimal helper.**

Create `lib/catalog/availability.ts` with:

```ts
import type { Product, ProductVariant } from "@/lib/api/types";

type ProductVariantSource = Pick<Product, "id" | "price" | "variants">;

export function getPurchasableVariant(product: ProductVariantSource): ProductVariant {
  return product.variants.find((variant) => variant.available)
    ?? product.variants[0]
    ?? {
      id: `${product.id}-default`,
      title: "One Size",
      price: product.price,
      available: true,
    };
}
```

- [ ] **Step 4: Run the focused test and verify it passes.**

Run:

```powershell
node --import tsx --test lib/catalog/availability.test.ts
```

Expected: 3 passing tests.

- [ ] **Step 5: Commit the helper and tests.**

```powershell
git add lib/catalog/availability.ts lib/catalog/availability.test.ts
git commit -m "feat: define purchasable catalog fallback"
```

## Task 2: Migrate public identity and canonical URLs

**Files:**

- Modify: `config/site.ts`
- Modify: `app/layout.tsx`
- Modify: `app/robots.ts`
- Modify: `app/sitemap.ts`
- Modify: `lib/store/auth.ts`
- Modify: `components/layout/Header.tsx`
- Modify: `components/layout/Footer.tsx`
- Modify: `app/page.tsx`
- Modify: `app/about/page.tsx`

- [ ] **Step 1: Update the single source of truth in `config/site.ts`.**

Set these values and keep the existing shipping/returns values unchanged:

```ts
name: "TREVON MERCHANTS",
tagline: "Personalized Gifts & Custom Items",
url: "https://trevonmerchants.com",
email: "support@trevonmerchants.com",
legal: {
  companyName: "TREVON MERCHANTS LLC",
  state: "New York",
  governingLaw: "State of New York, United States of America",
},
```

Do not add the private Gmail destination or any credential to this file.

- [ ] **Step 2: Make metadata and crawlers consume `siteConfig`.**

In `app/layout.tsx`, import `siteConfig` and replace hard-coded title/description/Open Graph values with `siteConfig.name`, `siteConfig.tagline`, `siteConfig.description`, and `siteConfig.url`.

In `app/robots.ts`, import `siteConfig` and set `sitemap: `${siteConfig.url}/sitemap.xml``. Keep `/api/`, `/cart`, and `/checkout` disallowed because they are not indexable content pages.

In `app/sitemap.ts`, import `siteConfig` and set `const baseUrl = siteConfig.url`.

In `lib/store/auth.ts`, set the storage key to `trevonmerchants-auth` so the production client bundle does not retain the old site identity and users do not reuse a stale old-site session key.

- [ ] **Step 3: Remove hard-coded capitalized old-brand labels from visible components.**

Use `siteConfig.name` for the header wordmark, footer wordmark, footer copyright/legal name, and the homepage/about brand labels. Preserve lower-case product-language terms such as “keepsake” only where they are ordinary product descriptions, not the old brand name.

- [ ] **Step 4: Verify the migration before continuing.**

Run:

```powershell
rg -n "keepsake\.shop|support@keepsake\.shop|@gmail\.com|Keepsake|keepsake-auth" app components config lib --glob '!lib/data/products.ts'
```

Expected: no old domain, old support address, Gmail address, or capitalized old-brand label in application code. Lower-case catalog description matches in `lib/data/products.ts` are allowed and are not brand identity.

- [ ] **Step 5: Commit the identity migration.**

```powershell
git add config/site.ts app/layout.tsx app/robots.ts app/sitemap.ts lib/store/auth.ts components/layout/Header.tsx components/layout/Footer.tsx app/page.tsx app/about/page.tsx
git commit -m "feat: apply Trevon Merchants site identity"
```

## Task 3: Make all catalog products addable

**Files:**

- Modify: `components/product/ProductCard.tsx`
- Modify: `app/product/[id]/page.tsx`
- Modify: `app/page.tsx`
- Test: `lib/catalog/availability.test.ts`

- [ ] **Step 1: Integrate the helper into `ProductCard`.**

Replace the `find(v => v.available)` guard with `getPurchasableVariant(product)`. Quick Add must always be enabled for a product returned by the API; remove the Sold Out badge and availability-dependent opacity/hover condition. Keep the selected variant title and variant price in the cart item.

- [ ] **Step 2: Integrate the helper into the product detail page.**

Build a local `variants` list that contains the source variants or the helper's synthetic One Size variant when the source list is empty. Select the first available variant when one exists, otherwise the first source variant. Do not disable variant buttons solely because `available` is false. Set the add button and mobile sticky add button to add the selected variant whenever a variant exists.

Set the product offer JSON-LD availability to `https://schema.org/InStock` for the site's explicit “all published products are purchasable” behavior; do not claim a real inventory quantity.

- [ ] **Step 3: Keep homepage featured products from filtering out source-unavailable items.**

In `app/page.tsx`, change the featured selection to use the first four API products (or the existing ordering) rather than filtering on `variant.available`. The cards themselves perform the deterministic variant fallback.

- [ ] **Step 4: Run unit and static checks.**

```powershell
node --import tsx --test lib/catalog/availability.test.ts lib/homepage.test.ts
npm run lint
```

Expected: all tests pass and ESLint exits 0 or reports only the repository's pre-existing warnings.

- [ ] **Step 5: Commit catalog behavior.**

```powershell
git add components/product/ProductCard.tsx app/product/[id]/page.tsx app/page.tsx
git commit -m "feat: allow every catalog product into cart"
```

## Task 4: Add the payment-unavailable checkout step

**Files:**

- Modify: `app/checkout/page.tsx`

- [ ] **Step 1: Change the step model to four steps.**

Replace the current label array with:

```ts
const checkoutSteps = ["Contact", "Shipping", "Payment", "Review"] as const;
```

Render separators based on `checkoutSteps.length - 1`, not a hard-coded `2`.

- [ ] **Step 2: Add the non-interactive payment panel.**

Render `step === 3` with a `fieldset disabled` or a non-form `div` that has `aria-disabled="true"`. Show disabled visual rows for Card number, Expiration date, and Security code without using live `<input>` elements, so no card data can be typed, captured, or submitted. Include:

```text
Card payment
Payments are temporarily unavailable. No payment will be processed.
```

Use `role="alert"` or `role="status"` on the message and connect it to the step heading with `aria-describedby`.

- [ ] **Step 3: Wire navigation without a payment call.**

Shipping's continue button moves to step 3. The payment panel's “Continue to Review” button moves to step 4 without reading any payment field. Each later step has a Back button. The Review panel keeps the existing order summary and has a disabled final action with the same unavailable message in accessible text.

- [ ] **Step 4: Add explicit negative assertions to the code review.**

Before committing, verify the checkout file contains no `fetch`, `XMLHttpRequest`, payment SDK import, card-number input, CVV input, payment token, or order-creation call. The only payment-related behavior is disabled UI copy and step navigation.

- [ ] **Step 5: Commit the checkout boundary.**

```powershell
git add app/checkout/page.tsx
git commit -m "feat: add unavailable payment checkout step"
```

## Task 5: Run the complete local verification

**Files:**

- Test: `lib/catalog/availability.test.ts`, `lib/homepage.test.ts`, all application routes through the build.

- [ ] **Step 1: Install from the lockfile and run tests.**

```powershell
npm ci
npm test
```

Expected: all Node tests pass.

- [ ] **Step 2: Run lint and production build.**

```powershell
npm run lint
npm run build
```

Expected: lint and Next.js production build complete successfully.

- [ ] **Step 3: Scan the source and generated server output for private/old identity.**

```powershell
rg -n --hidden -g '!node_modules' -g '!.git' -g '!.next/cache' "xkeysib-|cfut_|@gmail\.com|keepsake\.shop|support@keepsake\.shop" .
```

Expected: no matches. Do not print the matched content if a credential appears; stop and remove it from the source before continuing.

- [ ] **Step 4: Run the local browser smoke test.**

Start the existing app on port 3207, then verify these journeys in a browser:

1. Open `/shop`, add a product whose first variant is unavailable, and confirm the cart count increases.
2. Open a product detail page, select each variant including one marked unavailable in source data, add it, and confirm the cart drawer contains the selected title and price.
3. Open `/cart`, change quantity, remove an item, and enter checkout.
4. Advance Contact → Shipping → Payment → Review; confirm the payment panel is not editable and contains the exact unavailable message.
5. Confirm the final action is disabled and no payment network request is made.

- [ ] **Step 5: Commit any test-only adjustments and record the build evidence.**

```powershell
git status --short
git log -5 --oneline
```

The site repository must be clean before server deployment. Keep the successful test/build output in the task handoff, not in a committed log containing secrets.
