# TREVON MERCHANTS production deployment design

**Date:** 2026-09-14
**Status:** Approved design; implementation has not started

## Goal

Deploy the personalized-gifts storefront as the production site for TREVON MERCHANTS LLC at `trevonmerchants.com`, while preserving the two existing sites on the same Alibaba Cloud server. The public site must expose only `support@trevonmerchants.com`; the private Gmail destination is used only by Cloudflare Email Routing and must not appear in public site content, source, metadata, or operational output.

The storefront must support the complete shopping journey through cart and checkout. Because no production payment gateway is available yet, the checkout must stop at the payment step with an explicit unavailable message and must never collect card data, charge a customer, or create a paid order.

## Current project context

- Next.js 15 / React 19 application in this repository.
- Current local development port: `3207`.
- Product catalog contains 172 products across six categories.
- Cart state is client-side Zustand state with cart drawer and cart page flows.
- The current checkout is a demo Contact → Shipping → Review flow with payment disabled; it needs an explicit Payment step between shipping and review.
- Brand configuration still contains the previous Keepsake identity and domain and must be replaced for production.
- The server screenshots indicate Alibaba Cloud Linux, 2 vCPU, 2 GiB RAM, public IP `47.90.153.25`, and public HTTP/HTTPS access. These values are inputs for read-only verification, not an instruction to change DNS without checking the instance mapping.

## Architecture and isolation

Use one independent deployment unit for this site:

1. Build and run this Next.js app from its own directory.
2. Assign it a dedicated local application port that does not collide with either existing site.
3. Run it under a dedicated service identity and dedicated systemd unit.
4. Add a dedicated Nginx virtual host for `trevonmerchants.com` and `www.trevonmerchants.com` if the existing edge layer is Nginx. If the server uses another reverse proxy, follow the equivalent additive configuration pattern.
5. Validate the reverse-proxy configuration before a graceful reload. Do not restart the whole server or stop unrelated services.
6. Preserve existing site directories, service units, environment files, certificates, logs, and proxy routes. Make a timestamped backup of any shared proxy configuration before adding the new site entry.

Before any write, perform a read-only inventory of the server's proxy, process manager, listening ports, existing site roots, and current DNS. If the current topology cannot be mapped safely, stop and request direction instead of guessing.

## Public identity and privacy

Update the site configuration, metadata, footer, contact page, policy pages, JSON-LD, mail links, and any visible or crawlable content to use:

- Legal/company name: `TREVON MERCHANTS LLC`
- Canonical URL: `https://trevonmerchants.com`
- Public support address: `support@trevonmerchants.com`

The private Gmail destination must not be emitted into HTML, JavaScript bundles, source maps, structured data, robots/sitemap output, public DNS values, logs, screenshots, or deployment summaries. The existing Keepsake identity and old domain must not remain in public production output.

## Product and cart behavior

All published catalog products must be addable to the cart. The current quick-add logic requires an available variant; production behavior will provide a valid selectable/default variant for every published product rather than treating a missing availability flag as sold out.

The existing cart behavior remains client-side and must be verified for:

- quick add from product cards;
- add from product detail pages;
- variant selection where variants exist;
- quantity increase/decrease;
- removal;
- cart drawer and full cart page consistency;
- checkout navigation with an accurate subtotal and shipping/tax estimates.

No real inventory reservation or stock decrement is introduced in this release.

## Checkout and payment boundary

The checkout flow is:

`Contact → Shipping → Payment → Review`

The Payment step contains a clearly labeled disabled payment area and the message:

> Payments are temporarily unavailable. No payment will be processed.

The implementation must not:

- accept, validate, persist, log, or transmit card numbers or CVV data;
- call Stripe, PayPal, Brevo, or any other payment API;
- create a paid order or claim that an order was placed;
- enable the final order action while payment is unavailable.

The Review step may summarize the cart and entered contact/shipping information, but the final action remains disabled and explains that payment is not yet available. This behavior must be reflected in visible copy and accessible status text, not only in button styling.

## DNS, Cloudflare, and email routing

DNS changes will be based on a read-only snapshot of the existing zone. The planned records are:

- website A/AAAA or equivalent origin records for the verified production server;
- `www` canonical redirect/alias as appropriate;
- Cloudflare Email Routing MX and verification records for the `support` route only;
- Brevo domain ownership, SPF, DKIM, and DMARC records using the exact values supplied by the authenticated Brevo account;
- no public record containing the private Gmail destination.

DNS conflict rules:

- Cloudflare Email Routing MX records must not be mixed with Google Workspace or another inbound mail provider's MX records.
- There must be one SPF policy at the domain root; an existing policy must be merged rather than duplicated.
- Existing DKIM selectors and DMARC records must be checked before adding anything; duplicate records are not allowed.
- Mail and verification records remain DNS-only; only the web origin records may use Cloudflare proxying where appropriate.

Cloudflare AI crawler blocking, Bot Fight Mode, and relevant anti-crawl restrictions will be disabled as requested. Essential origin protection and non-crawler security controls remain unless they interfere with legitimate indexing. `robots.txt` and sitemap output will allow intended search-engine and AI crawler access.

Cloudflare Email Routing will forward only `support@trevonmerchants.com`. Catch-all routing is out of scope.

Brevo is the outbound sender. Gmail's “Send mail as” setup remains a user-operated step using Brevo's SMTP credentials; the API key is not placed in the site and is not assumed to be the SMTP password. The final handoff will document the verified SMTP hostname, port, encryption mode, SMTP login, and SMTP key location without exposing secrets.

## Security and change controls

- Do not copy `web.pem` into the repository or public server directories.
- Do not print, commit, or place Cloudflare/Brevo credentials in source, logs, or build artifacts.
- Verify the server instance and public IP before DNS cutover.
- Existing public 80/443 access must remain compatible with all three sites.
- SSH port 22 is shown as open to the world in the supplied screenshot. Restricting it to an administrator IP and disabling password login is recommended, but must be performed only after checking the current access path so the other sites and operator access are not interrupted.
- Rotate credentials that were exposed in chat or screenshots before production use.

## Validation and rollout

Validation will happen in this order:

1. Run local type-check/build/lint/tests and targeted cart/checkout tests.
2. Verify that public output contains the new company/domain/support identity and no private Gmail address or old Keepsake identity.
3. Build and start the isolated service on the server without touching the existing services.
4. Test the site through its local origin and through the new virtual host before DNS cutover.
5. Apply DNS and Cloudflare/Brevo changes only after the records are reconciled with the read-only snapshot.
6. Verify HTTPS, canonical redirects, all key routes, add-to-cart for the catalog, checkout blocking, and no payment network calls.
7. Verify Cloudflare Email Routing delivery to the private destination and inspect outbound mail headers for SPF, DKIM, and DMARC alignment.
8. Confirm the two existing sites still return their expected responses after the reload.

Rollback consists of removing only this site's additive proxy/service/DNS entries, restoring the backed-up shared proxy configuration if needed, and leaving the two existing sites untouched. DNS rollback must be limited to records created or changed for this site.

## Out of scope

- Production payment gateway integration.
- Real order creation, fulfillment, inventory reservation, or refunds.
- Replacing the existing authentication system beyond avoiding payment-related claims.
- Changing or migrating the two existing sites.
- Catch-all email routing.
