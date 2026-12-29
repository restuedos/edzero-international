# EDZero International

Website & headless CMS for **EDZero International** — LPK (*Indonesian Talent for Japan*). Rebranded from IJEF Corp.

This repo lives under the umbrella `~/Projects/edzero/` beside `edzero 2.0` (company profile) and `invora`. Local **MinIO, S3, pgAdmin, and nginx TLS** are provided by the shared **edzero 2.0** stack.

## Domains (local)

| Role | URL | Owner |
|------|-----|--------|
| LPK site | `https://lpk.edzero.test` | this repo → proxied by 2.0 nginx |
| LPK CMS | `https://cms.edzero.test` | this repo → proxied by 2.0 nginx |
| Postgres | shared **edzero 2.0** | DB `edzero_international`, user `lpk`, host `edzero-postgres` |
| S3 / MinIO / pgAdmin / Mailpit | `*.edzero.test` | **edzero 2.0** (bucket `edzero-lpk`) |

`/etc/hosts` (in addition to the edzero 2.0 list):

```text
127.0.0.1 lpk.edzero.test cms.edzero.test
```

## Quick start (Docker lokal)

```bash
cd ~/Projects/edzero
./dockhelp init
./dockhelp up international --build   # or: tools | site | invora | all
./dockhelp status
./dockhelp down
```

Options: `--build`, `--dev` (Strapi CMS develop override).

### CMS seed users

Configured in `infra/.env.local` / `.env.local.example` (`SEED_*`). Defaults:

| Role | Email | Password |
|------|-------|----------|
| Super Admin | `superadmin@edzero.co.id` | `change-me` |
| Content Admin | `admin@edzero.co.id` | `change-me` |
| Developer | `developer@edzero.co.id` | `change-me` |

Change passwords before any shared/staging use.

## Project-local compose

```bash
cd ~/Projects/edzero/edzero-international
cp infra/.env.local.example infra/.env.local
# Align AWS_* with edzero 2.0 MinIO credentials
./docker-helper.sh up    # or use umbrella dockhelp
```

Compose: `infra/docker-compose.local.yml` on network `edzero_shared` (app + CMS + Postgres only; no local MinIO/nginx).

## Production (self-contained)

Prod compose in `infra/docker-compose.yml` still ships its own nginx/MinIO when needed. Example domains:

| Role | URL |
|------|-----|
| Site | `https://lpk.edzero.co.id` |
| CMS | `https://cms.edzero.co.id` |
| S3 | `https://s3.edzero.co.id` (or shared apex) |

## Structure

```text
edzero-international/
├── apps/frontend/       # Next.js site
├── apps/cms/            # Strapi CMS
├── apps/shared/
├── EDZero International/  # Brand assets / logos
├── infra/               # local: app-only; prod: full stack
├── docs/
├── scripts/
└── docker-helper.sh
```

## Tech stack

- Next.js (frontend) · Strapi (CMS)
- PostgreSQL · shared MinIO (S3)
- Docker · umbrella `dockhelp`

## History

Git history is preserved from IJEF Corp. Remote for this fork: `git@github.com:restuedos/edzero-international.git`.
