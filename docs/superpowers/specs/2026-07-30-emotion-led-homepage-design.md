# Emotion-led Homepage Redesign

## Goal

Make the Keepsake homepage feel like a considered gift-finding experience instead of a standard category-first DTC storefront. The design follows selected visual direction 3: a wide editorial question, emotion-led pathways, irregular image crops, and restrained plum-on-champagne typography.

## Boundaries

- Scope is the homepage only. Existing shop, search, product, cart, policy, and checkout routes remain intact.
- Existing brand tokens remain authoritative: Plum `#6B3D5C`, Champagne `#FBF7F4`, Cormorant Garamond, and Figtree.
- All customer-facing product imagery remains the existing authentic Shopify CDN imagery. No generated imagery, stock replacement, ratings, review claims, or invented brand history will be introduced.
- Existing purchase paths, the 7-day return policy, sticky header, centered cart dialog, and demo-payment disclosure remain unchanged.

## Information Architecture

1. **Hero / gift question.** A full-width editorial hero asks, “What do you want them to feel?” It offers one clear CTA to the shop and four contextual routes: Custom Jewelry, Monogrammed Accessories, Custom Home Decor, and Photo Gifts. Each route derives its image from a matching catalog product.
2. **Emotion-led bridge.** A short “By feeling, not by filter” section replaces the immediate category-card grid. It pairs concise gift intents with links to the matching catalog category, keeping the existing category URLs and query parameters.
3. **Selected keepsakes.** The current product API remains the source of truth. Four available products continue to use `ProductCard`, preserving its availability-aware quick add and aligned-card requirements.
4. **Guide and proof content.** The current factual gift guides, 7-day return signal, shipping threshold, materials language, and newsletter remain, but move into lighter editorial bands rather than repeated rounded panels.

## Visual System

- Use a generous, nearly flat champagne field; reduce all-purpose surface cards and strong drop shadows.
- Create hierarchy through oversized serif type, thin plum rules, intentional asymmetry, image crop shapes, and whitespace.
- Use a narrow vertical index rail only at desktop sizes. It is decorative and hidden on smaller screens.
- Treat product-image shapes as image clipping and responsive layout, not as new image assets. Mobile collapses the irregular collage into a clear, tappable stacked list.
- Buttons remain accessible rectangles with visible keyboard focus; only their typographic treatment becomes more editorial.

## Interactions and Data

- The hero CTA links to `/shop`.
- Each emotion-led path links to its existing `/shop?cat=<category>` route.
- Product cards retain current hover-image, availability, quick-add, toast, and centered-cart behaviors.
- Loading and absent-image states preserve layout without showing placeholder product imagery.
- No new backend, checkout, account, or analytics behavior is added.

## Accessibility and Responsiveness

- Preserve semantic headings, visible focus states, descriptive `alt` text, and sufficient text contrast.
- Provide the collage routes as regular links rather than image-only hotspots.
- The oversized heading scales down at tablet and mobile widths without clipping; image crops become conventional responsive rectangles where necessary.
- Respect the existing reduced-motion rule.

## Verification

- Run TypeScript, lint, production build, and HTTP checks for the homepage and existing routes.
- Visually inspect the desktop and mobile homepage after startup. Confirm the hero CTA, every gift path, product quick add, and cart dialog work.
- Audit all homepage claims against current configuration and product data, including the 7-day return window and absence of reviews.

## Non-goals

- Adding products, payment processing, authentication, reviews, fabricated testimonials, or new marketing claims.
- Changing policy copy, site-wide navigation, or product detail structure.
