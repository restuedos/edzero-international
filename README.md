# LPK IJEF CORP — Website & CMS

Platform website company profile dan headless CMS untuk **LPK IJEF CORP** — lembaga pelatihan bahasa & budaya Jepang serta pengiriman tenaga kerja, mahasiswa, dan profesional ke Jepang.

> *Bridging Indonesia to Japan – Training • Study • Career*

---

## Daftar Isi

1. [Tentang Proyek](#tentang-proyek)
2. [Struktur Folder](#struktur-folder)
3. [Tech Stack](#tech-stack)
4. [Prasyarat](#prasyarat)
5. [Quick Start](#quick-start)
6. [Environment Variables](#environment-variables)
7. [Perintah & Script](#perintah--script)
8. [Development Lokal](#development-lokal)
9. [Docker](#docker)
10. [Database Migration & Seeder](#database-migration--seeder)
11. [CMS — Panduan Singkat](#cms--panduan-singkat)
12. [URL & Port Default](#url--port-default)
13. [Troubleshooting](#troubleshooting)

---

## Tentang Proyek

Proyek ini adalah **Phase 1** dari roadmap digital IJEF CORP, mencakup:

| Komponen | Deskripsi |
|----------|-----------|
| **Public Website** | Website perusahaan responsif dengan SEO |
| **CMS Dashboard** | Strapi untuk kelola konten secara mandiri |
| **Infrastructure** | Docker Compose (PostgreSQL, MinIO, CMS, Frontend) |

### Halaman Website

| Halaman | Route |
|---------|-------|
| Beranda | `/` |
| Tentang Kami | `/about` |
| Program | `/programs`, `/programs/[slug]` |
| Layanan | `/services` |
| Mitra | `/partners` |
| Berita | `/news`, `/news/[slug]` |
| Kontak | `/contact` |

### Content Types (Strapi)

Programs · Articles · Teams · Partners · Testimonials · Banners · Gallery · Global Settings

---

## Struktur Folder

```text
ijefcorp/
├── apps/
│   ├── frontend/          # Next.js 16 — website publik
│   │   ├── src/
│   │   │   ├── app/       # Routes (App Router)
│   │   │   ├── components/
│   │   │   ├── features/
│   │   │   ├── lib/api/   # Strapi API client
│   │   │   └── types/
│   │   ├── .env.example
│   │   └── Dockerfile
│   └── cms/               # Strapi v5 — headless CMS
│       ├── src/api/       # Content types
│       ├── database/
│       │   ├── migrations/
│       │   └── seeders/   # database/seeders/
│       ├── scripts/seed.js
│       ├── .env.example
│       └── Dockerfile
├── docker-helper.sh            # Helper Docker (local/prod)
├── infra/
│   ├── docker-compose.yml          # Produksi (nginx + certbot)
│   ├── docker-compose.local.yml    # Lokal (nginx + mkcert)
│   ├── .env.local.example
│   ├── .env.prod.example
│   └── docker/                     # nginx, certs, minio entrypoint
├── LPK IJEF CORP/         # Dokumen referensi proyek
├── package.json           # Root workspace scripts
└── README.md
```

---

## Tech Stack

| Layer | Teknologi |
|-------|-----------|
| Frontend | Next.js 16, TypeScript, Tailwind CSS v4, Framer Motion, Radix UI |
| CMS | Strapi v5 |
| Database | PostgreSQL 16 |
| Storage | S3-compatible (MinIO / Cloudflare R2 / AWS S3) |
| Deployment | Docker Compose |

---

## Prasyarat

| Tool | Versi |
|------|-------|
| Node.js | 20+ |
| npm | 10+ |
| Docker & Docker Compose | Opsional (untuk stack penuh) |
| PostgreSQL | Opsional (jika CMS dijalankan tanpa Docker) |

---

## Quick Start

### Opsi A — Development lokal (disarankan untuk coding)

```bash
# 1. Masuk ke folder proyek
cd ijefcorp

# 2. Install semua dependensi (monorepo workspaces)
npm install

# 3. Siapkan file environment
cp infra/.env.local.example infra/.env.local
cp apps/frontend/.env.example apps/frontend/.env.local
cp apps/cms/.env.example apps/cms/.env

# 4. Jalankan PostgreSQL via Docker
docker compose --env-file infra/.env.local -f infra/docker-compose.local.yml up -d postgres

# 5. Jalankan CMS + Frontend bersamaan
npm run dev:all
```

Buka:
- Website → http://localhost:3000
- Strapi Admin → http://localhost:1337/admin

### Opsi B — Semua service via Docker

```bash
cd ijefcorp
npm install
cp infra/.env.local.example infra/.env.local
./docker-helper.sh init --local
npm run docker:build
```

Buka (setelah `./docker-helper.sh init --local` + entri `/etc/hosts`):
- Website → https://ijef.test
- Strapi Admin → https://cms.ijef.test/admin
- MinIO Console → https://minio.ijef.test

---

## Environment Variables

Proyek memakai **3 file environment** terpisah:

| File | Digunakan untuk |
|------|-----------------|
| `infra/.env.local` | Docker Compose lokal (nginx + mkcert, `ijef.test`) |
| `infra/.env.prod` | Docker Compose produksi (nginx + certbot) |
| `apps/cms/.env` | Strapi saat `npm run dev:cms` di host |
| `apps/frontend/.env.local` | Next.js saat `npm run dev` di host |

Template: `infra/.env.local.example`, `infra/.env.prod.example`

### Setup awal

```bash
cp infra/.env.local.example infra/.env.local
cp apps/cms/.env.example apps/cms/.env
cp apps/frontend/.env.example apps/frontend/.env.local
./docker-helper.sh init --local   # mkcert untuk ijef.test
```

Hosts lokal (`/etc/hosts`):

```
127.0.0.1 ijef.test www.ijef.test cms.ijef.test s3.ijef.test minio.ijef.test
```

### Generate secret Strapi

```bash
openssl rand -base64 32
```

Salin output ke `APP_KEYS`, `JWT_SECRET`, `ADMIN_JWT_SECRET`, dll. di `apps/cms/.env` dan `infra/.env.local` (atau `infra/.env.prod`).

### Perbedaan host: lokal vs Docker

| Variabel | Dev lokal (`apps/cms/.env`) | Docker (`infra/.env.local`) |
|----------|----------------------------|------------------------|
| `DATABASE_HOST` | `127.0.0.1` | `postgres` |
| `AWS_ENDPOINT` | `http://127.0.0.1:9000` | `http://minio:9000` |
| `STRAPI_API_URL` (frontend) | `http://localhost:1337` | `STRAPI_INTERNAL_URL=http://cms:1337` |

---

## Perintah & Script

### Root (`ijefcorp/`)

Jalankan dari folder root proyek:

| Perintah | Deskripsi |
|----------|-----------|
| `npm install` | Install dependensi semua workspace |
| `npm run dev` | Jalankan frontend dev server (port 3000) |
| `npm run dev:cms` | Jalankan Strapi dev server (port 1337) |
| `npm run dev:all` | Jalankan frontend + CMS bersamaan |
| `npm run build` | Build production frontend & CMS |
| `npm run start` | Jalankan frontend production (setelah build) |
| `npm run seed` | Jalankan database seeder CMS |
| `npm run docker:init` | Init env lokal + generate sertifikat mkcert |
| `npm run docker:up` | Start stack lokal (nginx HTTPS) |
| `npm run docker:build` | Build image + start stack lokal |
| `npm run docker:logs` | Lihat logs stack lokal (live) |
| `npm run docker:down` | Stop stack lokal |
| `npm run docker:dev` | CMS Docker dengan **autoReload** (`strapi develop`) |
| `npm run docker:dev:logs` | Logs CMS mode development |
| `npm run docker:certs` | Regenerate sertifikat mkcert lokal |
| `npm run docker:prod:up` | Build + start stack produksi |
| `npm run docker:prod:down` | Stop stack produksi |

Helper lengkap: `./docker-helper.sh help` (`certbot-init`, `certbot-renew`, `seed`, `shell`)

### Frontend (`apps/frontend/`)

```bash
cd apps/frontend

npm run dev       # Dev server → http://localhost:3000
npm run build     # Build production
npm run start     # Jalankan build production
npm run lint      # ESLint
```

Atau dari root:

```bash
npm run dev --workspace=frontend
npm run build --workspace=frontend
npm run lint --workspace=frontend
```

### CMS (`apps/cms/`)

```bash
cd apps/cms

npm run develop           # Dev server + autoReload → http://localhost:1337
npm run develop:docker    # Sama, dengan --polling (untuk volume Docker)
npm run build             # Build admin panel
npm run start             # Production mode (setelah build)
npm run seed              # Seed data manual
npm run migration:generate  # Buat migration Knex baru
npm run console           # Strapi REPL console
npm run upgrade:dry       # Cek ketersediaan update Strapi
npm run upgrade           # Upgrade Strapi ke versi terbaru
```

Atau dari root:

```bash
npm run dev:cms --workspace=cms
npm run seed
```

### Docker Compose (langsung)

```bash
# Stack lokal (HTTPS via nginx + mkcert)
docker compose --env-file infra/.env.local -f infra/docker-compose.local.yml up -d

# PostgreSQL saja
docker compose --env-file infra/.env.local -f infra/docker-compose.local.yml up -d postgres

# CMS development dengan autoReload
npm run docker:dev
npm run docker:dev:logs

# Produksi
docker compose --env-file infra/.env.prod -f infra/docker-compose.yml up -d --build
./docker-helper.sh certbot-init   # sekali, setelah DNS & port 80 terbuka
```

### CMS: autoReload

Strapi **autoReload** hanya aktif di mode development (`strapi develop`), bukan `strapi start`. Fitur ini diperlukan untuk **Content-Type Builder** dan perubahan skema.

| Mode | Perintah | autoReload |
|------|----------|------------|
| Lokal (host) | `npm run dev:cms` | ✅ |
| Docker dev | `npm run docker:dev` | ✅ |
| Docker production | `npm run docker:up` (default) | ❌ |

Setelah `docker:dev`, perubahan di `apps/cms/config` dan `apps/cms/src` otomatis memuat ulang server.

---

## Development Lokal

### Alur kerja harian

```bash
# Terminal 1 — pastikan DB jalan
docker compose --env-file infra/.env.local -f infra/docker-compose.local.yml up -d postgres

# Terminal 2 — CMS + Frontend
npm run dev:all
```

### Build production (tanpa Docker)

```bash
# Build keduanya
npm run build

# Jalankan CMS production
cd apps/cms && npm run start

# Jalankan frontend production (terminal terpisah)
npm run start
```

### Lint frontend

```bash
npm run lint --workspace=frontend
```

---

## Docker

### Services

| Service | Container | Akses (lokal) | Keterangan |
|---------|-----------|---------------|------------|
| `nginx` | `ijef-nginx` | 80 / 443 | Reverse proxy + TLS (mkcert / certbot) |
| `frontend` | `ijef-frontend` | https://ijef.test | Next.js (internal 3000) |
| `cms` | `ijef-cms` | https://cms.ijef.test | Strapi (internal 1337) |
| `postgres` | `ijef-postgres` | 5432 (forward) | PostgreSQL |
| `minio` | `ijef-minio` | s3 / minio subdomain | S3 + console via nginx |
| `certbot` | `ijef-certbot` | — | Hanya stack produksi |

Port nginx: `APP_PORT` / `APP_TLS_PORT` di `infra/.env.local` atau `infra/.env.prod`.

### Variabel penting (`infra/.env.local` / `.env.prod`)

| Variabel | Fungsi |
|----------|--------|
| `POSTGRES_DB`, `POSTGRES_USER`, `POSTGRES_PASSWORD` | Kredensial database |
| `MINIO_ROOT_USER`, `MINIO_ROOT_PASSWORD` | Kredensial MinIO |
| `APP_KEYS`, `JWT_SECRET`, `ADMIN_JWT_SECRET`, dll. | Secret Strapi |
| `SEED_DATA` | Auto-seed saat CMS start (`true` / `false`) |
| `STRAPI_PUBLIC_URL` | URL CMS untuk browser (`https://cms.ijef.test`) |
| `STRAPI_INTERNAL_URL` | URL CMS dari container frontend (`http://cms:1337`) |
| `NEXT_PUBLIC_SITE_URL` | URL publik website (`https://ijef.test`) |
| `AWS_PUBLIC_URL` | URL publik MinIO (`https://s3.ijef.test`) |
| `AWS_BUCKET` | Nama bucket MinIO (`ijefcorp`) |

### Setup MinIO (sekali)

1. Buka https://minio.ijef.test (atau port forward 9001)
2. Login dengan `MINIO_ROOT_USER` / `MINIO_ROOT_PASSWORD` dari `infra/.env.local`
3. Buat bucket bernama `ijefcorp` (sesuai `AWS_BUCKET`)

---

## Database Migration & Seeder

### Migrations

File ada di `apps/cms/database/migrations/`. Dijalankan otomatis saat Strapi start jika `DATABASE_RUN_MIGRATIONS=true`.

```bash
# Buat migration baru
cd apps/cms
npm run migration:generate
```

### Seeders

Data seed ada di `apps/cms/database/seeders/`. Bersifat **idempotent** — tidak menduplikasi data yang sudah ada.

Struktur (mirip `database/migrations/`):

```
database/seeders/
├── lib/              # helpers & permissions
├── data/             # data statis
├── 01-public-permissions.js
├── 02-admin-roles.js
├── 03-admin-users.js
├── 04-global-settings.js
├── 05-programs.js
└── ...
```

| Data | Jumlah |
|------|--------|
| Global Settings | Profil perusahaan IJEF |
| Programs | 5 program |
| Articles | 3 artikel |
| Teams | 13 anggota tim |
| Partners | 8 mitra |
| Testimonials | 3 testimoni |
| Banners | 2 hero banner |

```bash
# Auto-seed saat Strapi bootstrap (default: aktif)
# Set di apps/cms/.env atau infra/.env.local:
SEED_DATA=true

# Manual seed
npm run seed
```

---

## CMS — Panduan Singkat

1. Buka http://localhost:1337/admin
2. Buat akun **Super Admin** (hanya pertama kali)
3. Kelola konten di **Content Manager**:

| Content Type | Fungsi |
|--------------|--------|
| Programs | Program Tokutei Ginou, Engineering, dll. |
| Articles | Berita & artikel |
| Teams | Founder, tim Indonesia & Jepang |
| Partners | Mitra perusahaan/universitas |
| Testimonials | Testimoni peserta & mitra |
| Banners | Hero homepage |
| Gallery | Foto kegiatan |
| Global Settings | Info perusahaan & sosial media |

**Tips:**
- Gunakan **Draft / Publish** untuk artikel dan program
- Set **isFeatured** agar muncul di homepage
- Atur **displayOrder** untuk urutan tampilan
- Role **Content Admin** & **Developer** dibuat otomatis oleh seeder

### Preview artikel

Preview memungkinkan editor melihat artikel (draft maupun published) di frontend sebelum/go-live, langsung dari Strapi admin.

**Setup (sekali):**

1. Set `PREVIEW_SECRET` yang sama di CMS dan frontend (`infra/.env.local`, `apps/cms/.env`, `apps/frontend/.env.local`)
2. Buat **API Token** di Strapi → Settings → API Tokens (tipe **Full access**)
3. Isi token ke `STRAPI_API_TOKEN` di `infra/.env.local` dan `apps/frontend/.env.local`

**Cara pakai:**

1. Buka **Content Manager → Articles** → pilih artikel
2. Simpan perubahan terlebih dahulu
3. Klik **Open preview** di panel kanan
4. Pratinjau draft tampil di `/news/[slug]` dengan banner kuning; versi published bisa dipilih dari tab preview Strapi

---

## URL & Port Default

| Layanan | URL |
|---------|-----|
| Website | http://localhost:3000 |
| Strapi Admin | http://localhost:1337/admin |
| Strapi API | http://localhost:1337/api |
| MinIO API | http://localhost:9000 |
| MinIO Console | http://localhost:9001 |
| PostgreSQL | `localhost:5432` |

---

## Troubleshooting

### Port sudah dipakai

Ubah port di `infra/.env.local`:

```env
POSTGRES_PORT=5433
CMS_PORT=1338
FRONTEND_PORT=3001
```

### Docker build gagal (`npm ci` / lockfile)

```bash
# Refresh lockfile di root
npm install

# Build ulang
npm run docker:build
```

### CMS tidak bisa connect ke database

Pastikan PostgreSQL sudah running:

```bash
docker compose --env-file infra/.env.local -f infra/docker-compose.yml ps
docker compose --env-file infra/.env.local -f infra/docker-compose.local.yml up -d postgres
```

Untuk dev lokal, pastikan `DATABASE_HOST=127.0.0.1` di `apps/cms/.env`.

### Frontend menampilkan data kosong / fallback

- Pastikan CMS berjalan di port 1337
- Cek `STRAPI_API_URL` di `apps/frontend/.env.local`
- Jalankan seeder: `npm run seed`
- Frontend memiliki **fallback data** dari Company Profile jika CMS belum tersedia

### `npm audit` menunjukkan vulnerability

```bash
# Aman — perbaiki yang non-breaking
npm audit fix

# JANGAN jalankan ini (akan downgrade Strapi/Next.js):
# npm audit fix --force
```

Sisa vulnerability berasal dari dependensi transitif Strapi. Pantau update dengan:

```bash
cd apps/cms && npm run upgrade:dry
```

### Reset database dari awal

```bash
docker compose --env-file infra/.env.local -f infra/docker-compose.yml down -v
docker compose --env-file infra/.env.local -f infra/docker-compose.local.yml up -d postgres
npm run dev:cms
```

---

## Fallback Data

Jika Strapi belum berjalan, frontend menampilkan data fallback dari **Company Profile IJEF 2025** agar UI tetap dapat di-preview saat development.

---

## Roadmap

| Phase | Fitur |
|-------|-------|
| **Phase 1** *(saat ini)* | Website + CMS |
| Phase 2 | Online Registration |
| Phase 3 | Student Portal |
| Phase 4 | Operational Management & Job Matching |
| Phase 5 | CRM Marketing |

---

## Lisensi

Proyek private — LPK IJEF CORP.
