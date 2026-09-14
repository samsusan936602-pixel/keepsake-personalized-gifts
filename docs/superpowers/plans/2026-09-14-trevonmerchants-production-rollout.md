# TREVON MERCHANTS Production Rollout Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Convert the existing personalized-gifts storefront into the production `trevonmerchants.com` site, keep the two sibling sites isolated on the same server, and configure support-mail routing without exposing the private Gmail destination or enabling real payments.

**Architecture:** The site changes are implemented in the existing Next.js app and verified locally first. The server deployment uses a dedicated application directory, process, port, systemd unit, and reverse-proxy virtual host; the two existing sites are only inventoried and health-checked. Cloudflare and Brevo are reconciled from read-only DNS snapshots, then changed additively with one support-only forwarding rule.

**Tech Stack:** Next.js 15, React 19, TypeScript, Zustand, Tailwind CSS v4, Framer Motion, Node.js/systemd, Nginx or the server's existing reverse proxy, Cloudflare DNS/Email Routing, Brevo SMTP/domain authentication.

---

## Plan split and execution order

The approved design spans three independent subsystems. Execute them in this order:

1. [Site and checkout plan](2026-09-14-trevonmerchants-site-checkout.md): public identity, product availability, cart, checkout payment boundary, SEO URLs, and local verification.
2. [Isolated server deployment plan](2026-09-14-trevonmerchants-server-deployment.md): read-only inventory, dedicated service, reverse proxy, TLS, health checks, and rollback.
3. [Cloudflare/Brevo mail plan](2026-09-14-trevonmerchants-cloudflare-brevo.md): DNS reconciliation, support-only Email Routing, Brevo authentication, crawler settings, Gmail handoff, and mail verification.
4. Run the final rollout checklist below only after all three plans pass their own tests.

The site plan must be committed before server work begins. Server and DNS work must not begin if the server topology, zone ownership, or credential rotation cannot be verified without guessing.

## Orchestration tasks

- [ ] Complete and commit the site/checkout plan; preserve the local build and browser-smoke evidence.
- [ ] Complete the server read-only inventory, deploy the isolated service, and verify all three site responses.
- [ ] Complete Cloudflare/Brevo DNS and mail routing, then verify inbound support delivery and outbound Send-as headers.
- [ ] Run the final acceptance checklist and record a rollback point for each changed system.

## Cross-plan safety gates

- Never copy `web.pem` into the repository or onto a public server directory.
- Do not use the Cloudflare token or Brevo API key as currently exposed in chat; rotate them first and inject replacements only into the process environment used for the specific command.
- Do not place the Gmail destination in source, HTML, JavaScript bundles, source maps, DNS values, logs, screenshots, or handoff output.
- Do not change shared proxy, firewall, systemd, DNS, or mail records until the current state has been captured and the exact additive change is known.
- Do not restart the server or stop unrelated processes. Use per-service reload/restart only after validation.
- Stop and request direction if the instance identity, public IP, reverse proxy ownership, or current DNS/MX topology does not match the approved design.

## Final acceptance checklist

- `https://trevonmerchants.com` serves the intended Next.js build.
- The two existing site domains still return their baseline status codes and expected titles after the new virtual host reload.
- Public pages use `TREVON MERCHANTS LLC`, `trevonmerchants.com`, and `support@trevonmerchants.com`; no private Gmail address or old `keepsake.shop` URL appears in production output.
- Every published product can be added from its card and detail page, including products whose source variant flags are false or missing.
- Cart drawer, cart page, quantities, variants, totals, and checkout navigation work.
- Checkout shows Contact → Shipping → Payment → Review; the payment panel is disabled, says `Payments are temporarily unavailable. No payment will be processed.`, collects no card data, makes no payment call, and leaves the final order action disabled.
- Cloudflare Email Routing has exactly one custom `support` forward rule and no catch-all rule.
- Cloudflare MX, Brevo SPF/DKIM/DMARC/ownership records, and web records have no duplicates or proxy-mode mistakes.
- AI crawler blocking/Bot Fight Mode settings requested by the user are disabled, while essential non-crawler origin protections remain.
- An external inbound test reaches the private destination, and a Gmail Send-as test through Brevo shows aligned SPF/DKIM/DMARC headers without processing a payment.
