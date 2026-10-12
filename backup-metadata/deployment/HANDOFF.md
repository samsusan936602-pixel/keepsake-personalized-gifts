# TREVON MERCHANTS deployment handoff

Public site: https://trevonmerchants.com
Company: TREVON MERCHANTS LLC
Public email: support@trevonmerchants.com

## Mail architecture and verified configuration

Inbound: support only -> Cloudflare Email Routing -> private verified destination. Catch-all disabled.
Outbound: Gmail Send mail as -> Brevo SMTP -> recipient.
Brevo domain verified and authenticated; support sender active.
Brevo setup test message: <202609140907.48594375064@smtp-relay.mailin.fr>; provider reports delivered to Cloudflare. Final inbox receipt and Gmail Send-as authentication must be distinguished from that provider event.

All DNS records are listed in dns-records.csv and dns-final.json, including the exact Cloudflare DKIM key and MX priorities. The zone was initially empty; no existing MX provider was displaced.
Brevo supplied two CNAME DKIM records, ownership TXT and DMARC. It did not require a Brevo SPF include or MX replacement. The sole apex SPF is Cloudflare's v=spf1 include:_spf.mx.cloudflare.net ~all. Brevo uses its own envelope sender/SPF infrastructure, with aligned domain DKIM supporting DMARC.
DMARC is p=none (monitoring), with reports to Brevo, not the private Gmail address.
Bot Fight Mode=false, AI bot protection=disabled, Cloudflare managed robots=false; AI search/training/user protection disabled. No custom blocking rules were present.

## Gmail setup — performed by owner

1. Gmail -> Settings -> See all settings -> Accounts and Import -> Send mail as -> Add another email address.
2. Name: TREVON MERCHANTS LLC. Email: support@trevonmerchants.com. Keep Treat as an alias enabled for this support identity.
3. SMTP server: smtp-relay.brevo.com
4. Port: 587. Encryption: TLS / STARTTLS.
5. SMTP username: b9463f001@smtp-brevo.com
6. Password: the SMTP key from Brevo -> SMTP & API -> SMTP. Generate an SMTP key if needed. The Brevo API key is NOT the SMTP password.
7. Complete the Gmail verification code/link arriving through the support forwarding route.
8. Set support as the default From address if desired; select reply from the same address to which the message was sent.
9. Send a test using support as From, inspect Show original at the receiving mailbox for SPF/DKIM/DMARC results and confirm the visible From/Reply-To are support.

Alternative: port 465 with SSL/TLS if required. No credentials are included in this handoff.

## Isolated origin

Server: 47.90.153.25
Dedicated account: trevonmerchants
Application root: /var/www/trevonmerchants
Release symlink: /var/www/trevonmerchants/current
Runtime: /opt/trevonmerchants/node-v22.23.2-linux-x64/bin/node
Service: trevonmerchants.service
Loopback upstream: 127.0.0.1:3217
Nginx virtual host: /etc/nginx/conf.d/trevonmerchants.conf
TLS: /etc/letsencrypt/live/trevonmerchants.com/fullchain.pem
TLS expiry at issuance: 2026-12-13
Existing certbot-renew.timer and reload-nginx.sh handle renewal.
MemoryMax=512M, CPUQuota=80%, dedicated unprivileged process.
Pre-change Nginx backup and sibling checksums: /root/trevon-backup-20260914

Sibling sites: kavirotrading.com and qeloratrading.com (baseline HTTPS 200). Their existing Nginx/service configuration must retain the baseline hashes.
No global runtime replacement, existing service restart, DNS change to sibling domains, or server reboot is needed.

## Operational commands

Check service: systemctl status trevonmerchants --no-pager
Read logs: journalctl -u trevonmerchants -n 100 --no-pager
Validate Nginx: nginx -t
Check sibling config integrity: sha256sum -c /root/trevon-backup-20260914/siblings.sha256

Rollback of this initial launch: stop only trevonmerchants.service; move only /etc/nginx/conf.d/trevonmerchants.conf out of conf.d into the backup directory; validate nginx -t then reload nginx. Revert only this domain's web DNS if required. Keep releases, certificates and backups for diagnosis. Never restore all Nginx files over newer sibling changes.

## Checkout boundary

172 products / 626 variants in the existing catalog. Guest checkout, persistent cart, validated contact/shipping inputs, review summary.
Card fields are non-input placeholders and final Place Order is disabled. No payment gateway, actual payment, created order, or working customer-account service is represented as active.
Shipping/returns business terms pre-existed; actual fulfillment capability is not independently verified.
## Final acceptance — 2026-09-14
- Release: 20260914-02, SHA256 2fc8317900ab1dfc2268686463cb0b36bb37e8b02788c12741ad31fe09d3af7e.
- Linux Next.js 15.5.22 production build: exit 0; 34 prerendered routes, product route server-rendered.
- Unit tests: 9 passed; TypeScript passed; lint passed with 14 existing warnings.
- Browser: Chromium, 1280px/1440px desktop and 390px mobile. Product variant 40 selected at $110; add-to-cart, drawer closing, required contact/shipping validation, back-navigation field retention, quantity update and reload persistence passed.
- Payment card input count: 0. Place Order disabled. No payment/order requests.
- Final homepage has a real mailto support CTA and no dead Subscribe button.
- Browser console: 0 errors / 0 warnings for the checked flow; mobile horizontal overflow false; checked cart images loaded.
- Public product HTML contains product title and JSON-LD without JavaScript; robots and sitemap both 200.
- Root and www HTTP redirects are correct. Cloudflare Full (strict) enabled.
- All three sites HTTPS 200 at 17:37 China time; sibling Nginx/service checksums unchanged.
- Gmail Send-as authentication remains owner-operated. Inbox confirmation for the test remains unconfirmed; analytics permission was unavailable. DNS authentication is verified, not a guarantee of mailbox placement or sender reputation.
- API keys/private SSH key/SMTP passwords are not in source, deployed app or handoff.
