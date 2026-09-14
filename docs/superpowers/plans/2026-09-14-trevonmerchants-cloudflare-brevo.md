# TREVON MERCHANTS Cloudflare and Brevo Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Point `trevonmerchants.com` to the verified isolated origin, configure support-only Cloudflare Email Routing, authenticate the domain in Brevo, permit legitimate crawlers, and hand off Gmail Send-as SMTP setup without exposing secrets.

**Architecture:** Capture Cloudflare DNS/settings and Brevo domain-auth state before any write. Reconcile one web-origin record set, Cloudflare's required mail-routing records, and Brevo's exact ownership/SPF/DKIM/DMARC values; then validate inbound support forwarding and outbound Gmail-to-Brevo delivery independently.

**Tech Stack:** Cloudflare zone/DNS/Email Routing, Brevo authenticated-domain settings and SMTP, PowerShell REST calls or the provider dashboards, `Resolve-DnsName`/`nslookup`/`dig`, Gmail web settings.

---

## Task 1: Rotate and scope provider credentials

- [ ] **Step 1: Rotate the Cloudflare API token and Brevo API key that appeared in chat.**

Create replacements with least privilege. Cloudflare access must cover the target zone's DNS edits, Email Routing changes, and the specific settings needed to disable AI crawler/Bot Fight restrictions; Brevo access must cover domain authentication lookup and the required sender/domain operations. Do not grant account-wide permissions when zone-scoped permissions are available.

- [ ] **Step 2: Inject the rotated values into the current process only.**

Use task-scoped variables such as `$TrevonCloudflareToken` and `$TrevonBrevoApiKey` or the provider's secret UI. Do not save them in the repository, `.env` files, PowerShell profiles, shell history, or deployment artifacts.

- [ ] **Step 3: Verify the credentials read-only.**

Cloudflare read-only zone check:

```powershell
$cfHeaders = @{ Authorization = "Bearer $TrevonCloudflareToken" }
Invoke-RestMethod -Headers $cfHeaders -Uri 'https://api.cloudflare.com/client/v4/zones?name=trevonmerchants.com&status=active'
```

Brevo read-only account/domain check should be performed through the authenticated Brevo domain/sender view or its current documented domain-auth endpoint. Record the exact domain-auth record payload returned by Brevo; never invent SPF/DKIM values.

Expected: the active Cloudflare zone is `trevonmerchants.com`, the account has permission to manage it, and Brevo shows the same domain or allows it to be added without a conflicting verified sender.

## Task 2: Capture and reconcile the current DNS state

**Files:**

- Create locally: a temporary DNS snapshot outside the repository.

- [ ] **Step 1: Export the complete current DNS record set.**

Use the Cloudflare zone ID returned in Task 1 to list all records. Save only record names, types, TTL, proxy status, and values that are not credentials. Also query public DNS:

```powershell
Resolve-DnsName trevonmerchants.com -Type A
Resolve-DnsName trevonmerchants.com -Type MX
Resolve-DnsName trevonmerchants.com -Type TXT
Resolve-DnsName _dmarc.trevonmerchants.com -Type TXT -ErrorAction SilentlyContinue
```

- [ ] **Step 2: Check for conflicts before planning writes.**

Apply these exact rules to the snapshot:

1. Keep only the verified web origin record(s) for the website; remove no unrelated hostnames.
2. Do not mix Cloudflare Email Routing MX records with Google Workspace or another inbound provider's MX records.
3. Merge Brevo's SPF mechanism into the one existing root SPF TXT record; never create a second `v=spf1` TXT record.
4. Preserve unrelated DKIM selectors and add only the exact Brevo selector(s) returned by Brevo.
5. Keep one `_dmarc` TXT record. If none exists, add `v=DMARC1; p=none; rua=mailto:support@trevonmerchants.com` for monitoring; if one exists, preserve its policy and merge only necessary reporting/authentication changes after review.
6. Keep MX/TXT/verification records DNS-only. Proxy only the web origin records where the existing architecture requires it.

If any conflict cannot be resolved from the snapshot, stop before writing and ask for the mail provider that should remain authoritative.

## Task 3: Configure the web DNS and crawler settings

- [ ] **Step 1: Add or update only the web records for the verified origin.**

Create the apex A/AAAA or equivalent record(s) that point to the verified server origin and a `www` alias that follows the canonical redirect plan. Use the existing zone's TTL conventions. Do not change MX, SPF, DKIM, or DMARC in this step.

- [ ] **Step 2: Disable the requested crawler blocks.**

In the zone's current Cloudflare security controls, disable AI crawler blocking/AI scraper blocking and Bot Fight Mode or equivalent anti-crawl settings that prevent legitimate search and AI crawlers. Do not disable unrelated WAF protections, origin access controls, rate limits for sensitive endpoints, or abuse protections unless they explicitly block crawlers.

- [ ] **Step 3: Confirm the site-level crawl policy.**

After the site build is deployed, request `/robots.txt` and `/sitemap.xml`. Confirm that the sitemap uses `https://trevonmerchants.com`, that content pages are allowed, and that only API/cart/checkout paths remain disallowed.

## Task 4: Configure support-only Cloudflare Email Routing

- [ ] **Step 1: Enable Email Routing only if the zone snapshot shows it is not active.**

Use the current Cloudflare Email Routing setup for the zone and let Cloudflare provide its required MX/verification records. Reconcile those records with the snapshot before saving. Do not add Gmail MX records.

- [ ] **Step 2: Add exactly one custom address route.**

Create a literal/custom address route for `support` at `trevonmerchants.com` with one forward action to the private destination. Complete the destination verification in Cloudflare. Do not create a catch-all route, wildcard rule, or additional public aliases.

- [ ] **Step 3: Validate inbound delivery.**

From an external mailbox, send a uniquely identifiable test message to `support@trevonmerchants.com`. Confirm it arrives at the private destination, then inspect the Cloudflare Email Routing activity record. Do not include the private destination in screenshots or the final public handoff.

## Task 5: Authenticate the domain in Brevo and reconcile mail records

- [ ] **Step 1: Add `trevonmerchants.com` to Brevo's authenticated sender/domain list.**

Use the domain-auth flow in the Brevo account associated with the rotated key. Capture the exact ownership, SPF, DKIM, and any CNAME/TXT records Brevo returns for this account; DKIM selector/value can differ by account and must not be guessed.

- [ ] **Step 2: Apply the returned records to Cloudflare without duplicates.**

Add ownership and DKIM records exactly as returned. Merge the Brevo SPF include into the existing root SPF record. Add or preserve DMARC according to the conflict rules in Task 2. Leave all mail records DNS-only.

- [ ] **Step 3: Trigger Brevo verification and recheck until authoritative DNS resolves.**

Use Brevo's verify/authenticate action only after public DNS returns the exact values. Confirm the domain is authenticated and the sender `support@trevonmerchants.com` is approved. Do not place an API key in the Next.js application.

## Task 6: Hand off Gmail Send-as SMTP setup

Provide the user these settings after Brevo authentication is confirmed:

```text
SMTP server: smtp-relay.brevo.com
Recommended port: 587
Encryption: STARTTLS
Username: Brevo SMTP login
Password: Brevo SMTP key (not the Brevo API key)
Fallback: port 465 with SSL/TLS if Gmail's setup requires it
From address: support@trevonmerchants.com
```

Gmail steps:

1. Gmail → Settings → See all settings → Accounts and Import.
2. Under “Send mail as”, choose “Add another email address”.
3. Enter the public support address and choose the Brevo SMTP server.
4. Use the Brevo SMTP login and SMTP key; enable the recommended encryption.
5. Complete the verification email/code delivered through Cloudflare Email Routing.
6. Send a test message from Gmail using the support address and inspect the recipient's headers for SPF, DKIM, and DMARC alignment.

Cloudflare remains inbound routing only; Brevo remains outbound SMTP. No Gmail address is displayed on the site or included in public DNS.

## Task 7: Validate and document the mail cutover

- [ ] **Step 1: Verify public DNS.**

```powershell
Resolve-DnsName trevonmerchants.com -Type A
Resolve-DnsName trevonmerchants.com -Type MX
Resolve-DnsName trevonmerchants.com -Type TXT
Resolve-DnsName mail._domainkey.trevonmerchants.com -Type CNAME -ErrorAction SilentlyContinue
Resolve-DnsName _dmarc.trevonmerchants.com -Type TXT
```

Use the exact DKIM selector returned by Brevo in place of `mail._domainkey` if the account returns a different selector.

- [ ] **Step 2: Run inbound and outbound tests.**

Confirm support inbound delivery, Gmail Send-as verification, a Brevo-authenticated outbound message, and the presence of SPF/DKIM/DMARC results in the received message headers. No test may involve a real payment.

- [ ] **Step 3: Produce the final configuration table without secrets.**

Document record type, name, value, TTL, proxy status, purpose, and verification result. Omit the private destination, API keys, SMTP key, and server private key. Include the Gmail SMTP instructions above, not credentials.
