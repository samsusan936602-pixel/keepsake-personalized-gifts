# TREVON MERCHANTS Isolated Server Deployment Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Deploy the verified Next.js build to the existing Alibaba Cloud server as an isolated service without changing or interrupting its two other sites.

**Architecture:** First capture a read-only map of the server's reverse proxy, processes, ports, site roots, and service units. Then add `/srv/trevonmerchants/current`, a dedicated service account and systemd unit bound to loopback on port `3217`, and one additive virtual host for `trevonmerchants.com`; use configuration validation and graceful reloads only.

**Tech Stack:** SSH/SCP, Alibaba Cloud Linux, Node.js, npm, systemd, Nginx or the currently installed reverse proxy, Let's Encrypt/Certbot if the existing TLS approach requires an origin certificate.

---

## Task 1: Rotate credentials and capture the local deployment artifact

**Files:**

- Read: `C:\Users\app\Desktop\新建文件夹\阿里云密钥\web.pem`
- Upload: `/srv/trevonmerchants/releases/$releaseSha/` on the server, where `$releaseSha` is the exact local Git SHA recorded in Task 1

- [ ] **Step 1: Confirm rotated credentials are available without writing them to disk.**

Set task-scoped process environment values for the rotated SSH/Cloudflare/Brevo credentials in the shell or secret UI. Do not put them in `.env`, PowerShell history, Git, the site directory, or command arguments. If the disclosed credentials have not been rotated, stop before connecting.

- [ ] **Step 2: Record the exact site commit to deploy.**

From the `nextjs` repository:

```powershell
git rev-parse HEAD
git status --short --branch
```

Expected: a clean branch with the completed site plan commits. Record the commit SHA for the release directory name.

- [ ] **Step 3: Create an archive without dependencies, build output, Git data, or secrets.**

From `D:\site-factory\sites\site-007-personalized-gifts\nextjs`:

```powershell
$releaseArchive = Join-Path $env:TEMP 'trevonmerchants-release.tgz'
tar --exclude=node_modules --exclude=.next --exclude=.git --exclude='*.pem' --exclude='.env*' -czf $releaseArchive .
Get-Item -LiteralPath $releaseArchive | Select-Object FullName,Length
```

Expected: one archive containing the application source and lockfile, with no private key or environment file.

## Task 2: Inventory the server and baseline all three sites without writes

**Files:**

- Read-only: server process, network, proxy, DNS, and service state.
- Create locally: a temporary, non-secret baseline report outside the repository.

- [ ] **Step 1: Verify the SSH host and instance identity.**

Use the supplied public IP only as a candidate and verify the SSH host fingerprint against the Alibaba Cloud console before accepting it. Then run:

```powershell
$sshKey = 'C:\Users\app\Desktop\新建文件夹\阿里云密钥\web.pem'
$server = 'root@47.90.153.25'
ssh -i $sshKey -o IdentitiesOnly=yes $server 'hostnamectl; cat /etc/os-release; ip -brief address; whoami'
```

Expected: Alibaba Cloud Linux identity, the expected public/private interfaces, and a root session using the key. If the host is not the intended production instance, stop.

- [ ] **Step 2: Inventory listening services, reverse proxy, and process manager.**

```powershell
ssh -i $sshKey -o IdentitiesOnly=yes $server 'set -o pipefail; printf "== ports ==\n"; ss -ltnp; printf "== proxies ==\n"; command -v nginx || true; command -v caddy || true; printf "== node ==\n"; command -v node || true; node --version || true; command -v npm || true; npm --version || true; printf "== services ==\n"; systemctl list-units --type=service --state=running --no-pager'
```

Expected: a complete list of current listeners and running services. Do not select port `3217` if it is already bound; stop and request a different approved port rather than taking over an existing listener.

- [ ] **Step 3: Capture existing proxy routes and site roots.**

For Nginx, run `nginx -T` and inspect only the `server_name`, `listen`, `root`, `proxy_pass`, certificate, and upstream lines. For Caddy, set `$caddyConfigPath` to the active path returned by `systemctl cat caddy`, then run `caddy adapt --config $caddyConfigPath --pretty` without writing output. Record the two existing domains, their service units, their upstream ports, and their document roots in the temporary baseline report.

- [ ] **Step 4: Baseline existing site responses.**

From the discovered domain list, run `curl -fsSI` against each existing HTTPS URL and record status, redirect target, and server header. Do not guess domains from the screenshots. These exact baseline checks are repeated after the new virtual host reload.

## Task 3: Create the isolated application release and service

**Files:**

- Create: `/srv/trevonmerchants/releases/$releaseSha/`
- Create/update symlink: `/srv/trevonmerchants/current`
- Create: `/etc/systemd/system/trevonmerchants.service`

- [ ] **Step 1: Create the dedicated service account and directories.**

Only after the inventory confirms that the names do not exist:

```bash
useradd --system --home-dir /srv/trevonmerchants --shell /usr/sbin/nologin trevonmerchants
install -d -o trevonmerchants -g trevonmerchants -m 0750 /srv/trevonmerchants/releases
install -d -o trevonmerchants -g trevonmerchants -m 0750 /srv/trevonmerchants/shared
```

If the account or directories already exist, inspect ownership and reuse them only when they belong exclusively to this site.

- [ ] **Step 2: Upload and unpack the release as the dedicated user.**

```powershell
$releaseSha = (git rev-parse HEAD).Trim()
$remoteRelease = "/srv/trevonmerchants/releases/$releaseSha"
scp -i $sshKey -o IdentitiesOnly=yes $releaseArchive "$server`:/tmp/trevonmerchants-release.tgz"
ssh -i $sshKey -o IdentitiesOnly=yes $server "set -eu; mkdir -p '$remoteRelease'; tar -xzf /tmp/trevonmerchants-release.tgz -C '$remoteRelease'; chown -R trevonmerchants:trevonmerchants '$remoteRelease'; ln -sfn '$remoteRelease' /srv/trevonmerchants/current; rm -f /tmp/trevonmerchants-release.tgz"
```

Expected: the current symlink points to the immutable `$releaseSha` directory and no other site directory changes.

- [ ] **Step 3: Install dependencies and build as the dedicated user.**

Use the absolute `node` and `npm` paths discovered in Task 2, then run:

```bash
cd /srv/trevonmerchants/current
sudo -u trevonmerchants npm ci
sudo -u trevonmerchants npm run build
```

Expected: a successful Next.js production build in this release directory. If the server's Node version cannot build the app, do not change the global Node installation; stop and use the approved runtime already used by the server's other sites.

- [ ] **Step 4: Create the systemd unit bound only to loopback port 3217.**

Create `/etc/systemd/system/trevonmerchants.service` with the verified absolute Node path:

```ini
[Unit]
Description=TREVON MERCHANTS Next.js storefront
After=network.target

[Service]
Type=simple
User=trevonmerchants
Group=trevonmerchants
WorkingDirectory=/srv/trevonmerchants/current
Environment=NODE_ENV=production
Environment=PORT=3217
Environment=HOSTNAME=127.0.0.1
ExecStart=/usr/bin/node node_modules/next/dist/bin/next start -H 127.0.0.1 -p 3217
Restart=on-failure
RestartSec=5
NoNewPrivileges=true
PrivateTmp=true
ProtectSystem=full
ProtectHome=true

[Install]
WantedBy=multi-user.target
```

If the inventory shows a different absolute Node path, replace only `/usr/bin/node` with that verified path. Do not use `npm run start` from systemd because the service must have a deterministic executable.

- [ ] **Step 5: Start and validate only the new service.**

```bash
systemctl daemon-reload
systemctl enable --now trevonmerchants.service
systemctl --no-pager --full status trevonmerchants.service
curl -fsSI http://127.0.0.1:3217/
```

Expected: only `trevonmerchants.service` starts, the local request returns a successful HTTP response, and `ss -ltnp` shows port `3217` bound to loopback.

## Task 4: Add the reverse-proxy route and TLS without touching sibling sites

**Files:**

- Backup: existing proxy configuration, timestamped outside the site release.
- Create: the proxy's additive site entry for `trevonmerchants.com`.

- [ ] **Step 1: Back up only the shared proxy configuration.**

For Nginx:

```bash
cp -a /etc/nginx /etc/nginx.backup-trevonmerchants-$(date +%Y%m%d%H%M%S)
```

For Caddy, copy the active Caddyfile to a timestamped backup. Record the exact backup path before editing.

- [ ] **Step 2: Add the HTTP reverse-proxy route.**

For Nginx, create an additive server block with the following upstream behavior and the discovered include/certificate conventions:

```nginx
server {
    listen 80;
    server_name trevonmerchants.com www.trevonmerchants.com;

    location / {
        proxy_pass http://127.0.0.1:3217;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
    }
}
```

Do not edit an existing sibling `server` block. If the active proxy is Caddy, add one site block that forwards only these two hostnames to `127.0.0.1:3217`.

- [ ] **Step 3: Validate the proxy configuration before reload.**

For Nginx run `nginx -t`; for Caddy run its config validation command against the active configuration. Expected: a successful validation with no warnings that change sibling routes.

- [ ] **Step 4: Provision origin TLS using the existing certificate strategy.**

If the server already uses a wildcard/origin certificate covering `trevonmerchants.com`, reuse only that verified certificate path. Otherwise create a webroot at `/var/www/letsencrypt`, obtain a certificate for `trevonmerchants.com` and `www.trevonmerchants.com` with the installed Certbot method, and add a dedicated 443 block that proxies to `127.0.0.1:3217`. Do not run a certificate command that rewrites unrelated virtual hosts.

Set the Cloudflare SSL mode to Full (strict) only after the origin certificate responds correctly.

- [ ] **Step 5: Reload only the reverse proxy and recheck all sites.**

```bash
nginx -t && systemctl reload nginx
```

Use the equivalent graceful reload for Caddy. Set `$originIp` to the verified server address from Task 2, then repeat the baseline `curl -fsSI` checks for both existing domains and run `curl -fsSI --resolve "trevonmerchants.com:443:$originIp" https://trevonmerchants.com/` before DNS cutover. Expected: the new site responds, both sibling sites match their baseline, and no unrelated service was restarted.

## Task 5: Roll back safely if any sibling site changes

- [ ] **Step 1: Stop only the new unit and remove only its additive proxy entry.**

```bash
systemctl disable --now trevonmerchants.service
```

Restore the timestamped proxy backup only if the validation diff shows an unintended shared-config change, then run the proxy's validation command and graceful reload.

- [ ] **Step 2: Recheck all three sites and preserve the release directory.**

Do not delete the release or backup during the first rollback; retain them for diagnosis. Confirm the two existing sites return their recorded baseline status and redirect behavior.
