---
sidebar_position: 6
title: Operation
description: Backups, updates and troubleshooting during operation.
---

# Operation

## Backups

Two things are irreplaceable: the **database** and the **uploaded
files**. Everything else can be regenerated.

```bash
cd /opt/openeos
mkdir -p backups

# Database
sudo docker compose exec -T postgres \
  pg_dump --clean --if-exists -U openeos openeos | gzip > backups/db-$(date +%F).sql.gz

# Public files (product and category images, profile pictures)
sudo docker run --rm \
  -v openeos_uploads:/from -v "$PWD/backups":/to alpine \
  tar czf /to/uploads-$(date +%F).tar.gz -C /from .

# Private storage (with the Cloud TSE the TSE exports and the DSFinV-K
# archive, to be kept for 10 years; plus the assistant's menu imports)
sudo docker run --rm \
  -v openeos_private_storage:/from -v "$PWD/backups":/to alpine \
  tar czf /to/private-$(date +%F).tar.gz -C /from .
```

Also back up the `.env` file — without
`TWO_FACTOR_ENCRYPTION_KEY`, stored two-factor secrets are worthless after
a restore. Without a dedicated `INTEGRATION_ENCRYPTION_KEY`, the same goes
for saved SumUp credentials and the webhook secrets, and without
a dedicated `PIN_PEPPER` for all till PINs. If these keys are set, they
belong in the backup as well, with the Cloud TSE also `TSE_ENCRYPTION_KEY`.

Daily at 3 a.m., with 14 days of retention:

```bash
sudo crontab -e
```

```cron
0 3 * * * cd /opt/openeos && docker compose exec -T postgres pg_dump --clean --if-exists -U openeos openeos | gzip > backups/db-$(date +\%F).sql.gz && find backups -name 'db-*.sql.gz' -mtime +14 -delete
```

:::warning[A backup that has never been restored is not a backup]
Restore the backup once on a test system **before** you
need it. A festival is the wrong moment to discover that the file
was empty.
:::

### Restoring

```bash
sudo docker compose stop api web
gunzip -c backups/db-2026-09-25.sql.gz | \
  sudo docker compose exec -T postgres psql -U openeos -d openeos
sudo docker compose start api web
```

## Updating

```bash
cd /opt/openeos
sudo docker compose pull
sudo docker compose up -d
```

Database migrations run automatically on start
(`DATABASE_MIGRATIONS_RUN=true`). **Back up the database first** —
migrations cannot easily be undone.

Do not update during a running event: with a single instance, tills
briefly lose their connection.

:::warning[Updating to the version of 19 December 2026]
This update ends “All features (existing)”. Organizations in Germany without
a TSE no longer accept cash afterwards, unless you deliberately allow it with
`ALLOW_CASH_WITHOUT_TSE=true`. Read the
[upgrade note](./gehostet-oder-selbst.md#ende-bestand) first.
:::

### Pinning a version (optional) {/* #stand-festnageln */}

With `:latest`, every `docker compose pull` fetches the newest release. OpenEOS
ships as a rolling release – there are no version numbers like 2.0 any more
since 18 December 2026. Instead, every release is named after its day: besides
`:latest`, the images carry a date tag `:YYYY.MM.DD`, e.g.
`ghcr.io/openeos-project/openeos-api:2026.12.21`. A second release on the same
day is tagged `:2026.12.21.2` (then `.3` and so on). For every date tag there is
a GitHub release `v2026.12.21` with notes on what changed.

You find the newest tag
- under [Releases of openeos-api](https://github.com/OpenEOS-Project/openeos-api/releases)
  or
- on the image's package page, e.g.
  [openeos-api](https://github.com/OpenEOS-Project/openeos-api/pkgs/container/openeos-api)
  (for dashboard and shop: `openeos-web` and `openeos-shop`).

Put the tag into `docker-compose.yml` instead of `:latest`. Use the same date
tag for API, dashboard (`openeos-web`) and shop so that they match:

```yaml
  api:
    image: ghcr.io/openeos-project/openeos-api:2026.12.21
  # …
  web:
    image: ghcr.io/openeos-project/openeos-web:2026.12.21
  # …
  shop:
    image: ghcr.io/openeos-project/openeos-shop:2026.12.21
```

If a tag only exists for some of them (only the API was released that day, for
example), use the newest earlier tag for the others.

Updating then means:

1. Read the release notes of every release between yours and the new one.
2. **Back up the database** (see [Backups](#backups)).
3. Change the tags in `docker-compose.yml`, then `pull` and `up -d` as above.

Which release is running is shown by `/api/health` in the `version` field and
in the dashboard under **Settings → About OpenEOS**.

For exact pinning, every image is also tagged with the short commit hash
(`…/openeos-api:<hash>`), or use the digest (`…@sha256:…`). Older images also
carry tags like `:1.0.512` – these are no longer produced; use the date tag
for new releases.

### Updating without interruption (optional)

With a reverse proxy (see
[Installation](./installation.md#with-your-own-domain-and-https)) you can
update even during a festival. The new version then starts next to the old
one and only takes over once it is ready. To do this:

1. Remove the fixed `ports:` from the `api` service and set
   `DATABASE_MIGRATIONS_RUN: 'false'`.
2. Add a `healthcheck` and `stop_grace_period: 30s` to the `api` service, as
   well as the one-off `migrate` service that runs the migrations beforehand.
   Templates for both are in `docker-compose.prod.yml` in the API
   repository:

   ```yaml
     migrate:
       image: ghcr.io/openeos-project/openeos-api:latest
       profiles: ['tools']
       restart: 'no'
       command: ['node', 'node_modules/typeorm/cli.js', 'migration:run', '-d', 'dist/src/config/data-source.js']
       environment:
         NODE_ENV: production
         DATABASE_HOST: postgres
         DATABASE_USER: openeos
         DATABASE_PASSWORD: ${DATABASE_PASSWORD:?DATABASE_PASSWORD missing}
         DATABASE_NAME: openeos
       depends_on:
         postgres: { condition: service_healthy }
   ```

3. Install the Docker plugin
   [docker-rollout](https://github.com/wowu/docker-rollout).
4. Update like this:

   ```bash
   sudo docker compose pull api
   sudo docker compose run --rm migrate
   sudo docker rollout api
   ```

If the new instance does not become healthy, the old one stays active.
OpenEOS migrations are built so that the previous version keeps working with
the new schema. Details are in the API README under "Mehrere Instanzen".

### Checking whether sales are running

For your own update scripts there is an endpoint that reports whether an
active event has had real orders in the last 30 minutes. To use it, set a
`DEPLOY_GUARD_TOKEN` on the `api` service (at least 32 characters, e.g.
`openssl rand -hex 32`):

```bash
curl -H "Authorization: Bearer <DEPLOY_GUARD_TOKEN>" \
  http://localhost:3000/api/internal/deploy-guard
```

If the response contains `"busy":true`, wait with the update. Without a
token the endpoint responds with `404`.

## Troubleshooting

```bash
# What do the services say?
sudo docker compose logs -f api
sudo docker compose ps

# Are the database and Redis reachable?
curl http://localhost:3000/api/health/ready
```

### The server does not start

| Message in the log | Cause |
|---|---|
| `JWT_SECRET is required` | The value is missing from the `.env`. |
| `TWO_FACTOR_ENCRYPTION_KEY … not set` | Likewise; at least 32 characters. |
| Connection error to Redis | Redis is not running. The server does not start without Redis. |
| `ECONNREFUSED … 5432` | PostgreSQL is not ready yet — a restart usually solves the problem. |

### The dashboard stays empty

Almost always `API_URL` is wrong: it must contain the address at which
**the browser** reaches the server, not `localhost`.

```bash
# What does the web service pass on to the browser?
curl -s http://192.168.1.50:3001/login | grep -o '__OPENEOS_RUNTIME_CONFIG__={[^<]*}'
```

If it does not show your server address, correct `API_URL` in the `.env`
and restart:

```bash
sudo docker compose up -d --force-recreate web
```

Second most common cause: the address is missing from the server's `CORS_ORIGINS`. The
browser's developer console then shows a CORS error.

### Tills and displays do not update

The persistent connection is not established. Behind a reverse proxy, the
sticky sessions are usually missing (`sticky.cookie`, see
[Installation](./installation.md#with-your-own-domain-and-https)). If you use your own
Content Security Policy in the proxy, `wss:` must be allowed — `https:` does
**not** cover it.

### OpenEOS is asking for payment

```bash
curl http://localhost:3000/api/setup/status
```

If it says `"mode":"saas"`, `DEPLOYMENT_MODE=selfhosted` is not taking effect. The
variable must be set both in the `.env` and in the `environment:` block of the
`api` service.

## Adjusting the limits

The hosted service limits how many organizations an account may have (5) and
how many members an organization has (10, active members plus pending
invitations). A standalone installation has only one organization anyway, but
the member limit applies there too. The only exception is the administrator
from the initial setup when they create or invite accounts themselves. On top
of that there is a technical limit for [servers](../bedienungen.md) (200 per
organization). Set the values in `.env` and in the `environment:` block of
the API service; `0` means unlimited:

```bash
ORGANIZATIONS_PER_USER_LIMIT=5
MEMBERS_PER_ORGANIZATION_LIMIT=0
WAITERS_PER_ORGANIZATION_LIMIT=200
```

Then restart the API service
(`sudo docker compose up -d --force-recreate api`).

## Emergency number for your team

With `OPERATOR_EMERGENCY_PHONE` on the `api` service you store a phone number
for critical failures, for example that of your technician. While an activated
event is planned or running, it appears in the dashboard, on the events page and at the
till in the menu under **Emergency support**. If left empty, it appears
nowhere.

## Ticket system

The hosted version forwards support requests from the app and the website
forms as tickets to [Zammad](https://zammad.org). This is part of the hosted
support: a self-hosted installation has no **Help & support** menu item, and you
leave `ZAMMAD_URL` and `ZAMMAD_TOKEN` empty. The variables are described in
the API README under "Support über Zammad".

## Retention and deletion

The nightly automatic deletion of personal data (guest data, shift
registrations, servers, expired sign-in links) is **off** in Single
Organization mode — here you decide as the operator. To switch it on, set
`RETENTION_ENABLED: 'true'` on the `api` service; without
`RETENTION_DRY_RUN: 'false'` the run only counts and deletes nothing. Periods
and all variables are in the API README under "Aufbewahrung und Löschung".

## Data minimization

A self-hosted installation sends **nothing** to the outside. Optional
integrations stay off as long as you do not store any credentials:
error reports (Sentry), card payment (SumUp), email delivery, the
[assistant](./assistent.md) and the Cloud TSE. Webhooks only send data out
when an admin adds a receiver under **Settings → Organization → Webhooks**.
By default they only accept public `https://` addresses; you allow a receiver
on your own network with `WEBHOOKS_ALLOW_PRIVATE_NETWORKS: 'true'` on the
`api` service (and `http://` with `WEBHOOKS_ALLOW_HTTP: 'true'`).

One exception worth knowing about: emails that are sent embed the
OpenEOS logo from `openeos.de`. It is loaded by the **recipient's** browser,
not by your server — so it only affects email notifications you have switched on.

## Help

Support requests to us (the **Help & support** menu item) belong to the hosted
service; a self-hosted installation does not show that menu item.
For self-hosted installations:

- **Bugs and questions**: [GitHub Issues](https://github.com/OpenEOS-Project)
- **Manual**: the other chapters apply here too – without unlocking,
  billing, cloud TSE and the automatic tax office notification (see
  [Hosted or self-hosted](./gehostet-oder-selbst.md))
