# LPK IJEF CORP — Website & CMS

Platform website company profile dan headless CMS untuk **LPK IJEF CORP** — lembaga pelatihan bahasa & budaya Jepang serta pengiriman tenaga kerja, mahasiswa, dan profesional ke Jepang.

> *Bridging Indonesia to Japan – Training • Study • Career*

---

## Daftar Isi

1. [Tentang Proyek](#tentang-proyek)
2. [How to Run — Local](#how-to-run--local)
3. [How to Run — Production](#how-to-run--production)
4. [Struktur Folder](#struktur-folder)
5. [Tech Stack](#tech-stack)
6. [Prasyarat](#prasyarat)
7. [Environment Variables](#environment-variables)
8. [Perintah & Script](#perintah--script)
9. [Development Lokal (tanpa Docker penuh)](#development-lokal-tanpa-docker-penuh)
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

Programs · Articles · Teams · Partners · Testimonials · Banners · Gallery · Home Highlights · Service Steps · Stats · **Contact Inquiries** · Global Settings

---

## How to Run — Local

Stack lokal memakai **Docker Compose** + **nginx** + **mkcert** dengan domain `*.ijefcorp.test`.

### 1. Prasyarat

| Tool | Catatan |
|------|---------|
| Docker & Docker Compose | Wajib untuk stack penuh |
| Node.js 20+ & npm | Untuk `npm install` / seed manual |
| [mkcert](https://github.com/FiloSottile/mkcert) | Opsional; script fallback ke OpenSSL jika tidak ada |

### 2. Setup sekali

```bash
cd ijef-corp

# Dependensi monorepo (lockfile root)
npm install

# Environment Docker lokal
cp infra/.env.local.example infra/.env.local
# Edit secret: POSTGRES_PASSWORD, APP_KEYS, MINIO_*, SEED_* , PREVIEW_SECRET, dll.

# TLS dev + folder certbot
./docker-helper.sh init --local

# Hosts (sudo)
sudo tee -a /etc/hosts <<'EOF'
127.0.0.1 ijefcorp.test www.ijefcorp.test cms.ijefcorp.test s3.ijefcorp.test minio.ijefcorp.test pgadmin.ijefcorp.test
EOF

# Trust sertifikat mkcert di browser (jika memakai mkcert)
# mkcert -install
```

### 3. Jalankan stack

```bash
# Build image + start semua service
./docker-helper.sh up -d --build --local

# Atau via npm
npm run docker:build
```

Tunggu hingga `ijef-postgres` dan `ijef-minio` **healthy**, lalu CMS & frontend siap.

### 4. URL lokal

| Layanan | URL |
|---------|-----|
| Website | https://ijefcorp.test |
| Strapi Admin | https://cms.ijefcorp.test/admin |
| Strapi API | https://cms.ijefcorp.test/api |
| MinIO / S3 | https://s3.ijefcorp.test |
| MinIO Console | https://minio.ijefcorp.test |
| pgAdmin | https://pgadmin.ijefcorp.test |

Login admin default (dari seeder, sesuaikan di `infra/.env.local`):

| Role | Email contoh |
|------|----------------|
| Super Admin | `superadmin@ijefcorp.id` |
| Content Admin | `admin@ijefcorp.id` |
| Developer | `developer@ijefcorp.id` |

### 5. Perintah operasional lokal

```bash
./docker-helper.sh logs --local          # semua log
./docker-helper.sh logs --local cms      # log CMS saja
./docker-helper.sh down --local          # stop stack
./docker-helper.sh seed --local            # jalankan seeder manual
./docker-helper.sh dev --local             # CMS autoReload (Content-Type Builder)
./docker-helper.sh up -d --build --local frontend   # rebuild frontend saja
./docker-helper.sh certs --local           # regenerate TLS mkcert
./docker-helper.sh reset-pgadmin --local   # reset login pgAdmin
```

### 6. API Token, preview artikel & formulir kontak (lokal)

1. Set `PREVIEW_SECRET` **sama** di `infra/.env.local` (CMS + frontend via Compose).
2. Buat **API Token** di Strapi → Settings → API Tokens → **Custom** (disarankan): `find` pada **Article** + `create` pada **Contact Inquiry** — jangan pakai Full Access di production. Isi `STRAPI_API_TOKEN` di `infra/.env.local`.
3. Rebuild frontend: `./docker-helper.sh up -d --build --local frontend`.
4. **Preview:** Content Manager → Articles → simpan → **Open preview**. Menutup panel preview (✕) di Strapi keluar dari preview mode di frontend.
5. **Kontak:** uji `/contact` — pesan masuk ke **Contact Inquiries** di CMS (submit memakai token yang sama; tanpa token form gagal).
6. **Webhook revalidation:** set `REVALIDATION_SECRET` di `infra/.env.local`, rebuild frontend, lalu buat webhook di Strapi (lihat [Webhook revalidation](#webhook-revalidation-cache-frontend) di bawah).

Banner pratinjau mengikuti **bahasa frontend** (locale dokumen / switcher JP | EN | ID), bukan bahasa UI Strapi.

### 7. Coding tanpa rebuild Docker (opsional)

```bash
# Hanya database di Docker
docker compose --env-file infra/.env.local -f infra/docker-compose.local.yml up -d postgres minio

cp apps/cms/.env.example apps/cms/.env
cp apps/frontend/.env.example apps/frontend/.env.local
# Sesuaikan DATABASE_HOST=127.0.0.1, AWS_ENDPOINT=http://127.0.0.1:9000, STRAPI_API_URL=http://localhost:1337

npm run dev:all
# Website → http://localhost:3000 | CMS → http://localhost:1337/admin
```

---

## How to Run — Production

Stack produksi memakai `infra/docker-compose.yml` + **nginx** + **Let's Encrypt (certbot)**.

### 1. Prasyarat server

| Item | Rekomendasi |
|------|-------------|
| OS | Ubuntu 24.04 LTS |
| RAM | 8 GB+ |
| Port | 80 dan 443 terbuka ke internet |
| DNS | A/AAAA record ke server untuk domain produksi |

### 2. Setup environment

```bash
cd ijef-corp
npm install

cp infra/.env.prod.example infra/.env.prod
```

Edit `infra/.env.prod` — **wajib** diganti sebelum deploy:

| Variabel | Contoh produksi |
|----------|-----------------|
| `POSTGRES_PASSWORD` | password kuat |
| `APP_KEYS`, `JWT_SECRET`, `ADMIN_JWT_SECRET`, dll. | `openssl rand -base64 32` |
| `MINIO_ROOT_USER` / `MINIO_ROOT_PASSWORD` | kredensial kuat |
| `NEXT_PUBLIC_SITE_URL` | `https://ijefcorp.id` |
| `FRONTEND_URL` | `https://ijefcorp.id` |
| `STRAPI_PUBLIC_URL` | `https://cms.ijefcorp.id` |
| `AWS_PUBLIC_URL` | `https://s3.ijefcorp.id` |
| `AWS_BUCKET` | `ijefcorp` |
| `PREVIEW_SECRET` | string acak panjang |
| `STRAPI_API_TOKEN` | token API Strapi (preview draft + submit formulir kontak) |
| `SEED_*` | set `SEED_DATA=false` setelah bootstrap pertama |

### 3. Deploy pertama

```bash
# Pastikan DNS sudah mengarah ke server
./docker-helper.sh init --prod

# Build & start stack
./docker-helper.sh up -d --build --prod

# Sertifikat TLS (sekali, nginx harus sudah jalan & port 80 reachable)
./docker-helper.sh certbot-init --prod
```

### 4. URL produksi

| Layanan | URL |
|---------|-----|
| Website | https://ijefcorp.id |
| Strapi Admin | https://cms.ijefcorp.id/admin |
| Media (S3) | https://s3.ijefcorp.id |

Bucket MinIO dibuat otomatis oleh entrypoint (`AWS_BUCKET`). Pastikan `AWS_PUBLIC_URL` dan `AWS_BUCKET` konsisten.

### 5. Operasional produksi

```bash
./docker-helper.sh logs --prod
./docker-helper.sh up -d --build --prod frontend   # deploy ulang frontend
./docker-helper.sh up -d --build --prod cms        # deploy ulang CMS
./docker-helper.sh certbot-renew --prod            # perpanjang TLS (cron)
./docker-helper.sh seed --prod                     # seed manual jika perlu
./docker-helper.sh down --prod
```

### 6. Checklist setelah deploy

- [ ] Login Strapi admin & ganti password seeder
- [ ] `STRAPI_API_TOKEN` terisi (permission `create` Contact Inquiry + `find` Article) & frontend di-rebuild
- [ ] Upload / publish konten
- [ ] Uji formulir kontak → **Contact Inquiries** di CMS (wajib ada token)
- [ ] Uji preview artikel draft
- [ ] Cek gambar media memuat dari `s3.ijefcorp.id`
- [ ] Set `SEED_DATA=false` untuk restart berikutnya (opsional)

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
| CMS | Strapi v5, CKEditor (HTML) |
| Database | PostgreSQL 16 |
| Storage | S3-compatible (MinIO / Cloudflare R2 / AWS S3) |
| Deployment | Docker Compose |

---

## Prasyarat

| Tool | Versi |
|------|-------|
| Node.js | 20+ |
| npm | 10+ |
| Docker & Docker Compose | Wajib untuk stack penuh (lihat [How to Run — Local](#how-to-run--local)) |
| PostgreSQL / MinIO | Opsional jika hanya `npm run dev:all` di host |

---

## Environment Variables

Proyek memakai **3 file environment** terpisah:

| File | Digunakan untuk |
|------|-----------------|
| `infra/.env.local` | Docker Compose lokal (nginx + mkcert, `ijefcorp.test`) |
| `infra/.env.prod` | Docker Compose produksi (nginx + certbot) |
| `apps/cms/.env` | Strapi saat `npm run dev:cms` di host |
| `apps/frontend/.env.local` | Next.js saat `npm run dev` di host |

Template: `infra/.env.local.example`, `infra/.env.prod.example`

### Setup awal (ringkas)

```bash
cp infra/.env.local.example infra/.env.local
cp apps/cms/.env.example apps/cms/.env
cp apps/frontend/.env.example apps/frontend/.env.local
./docker-helper.sh init --local
```

Hosts lokal (`/etc/hosts`):

```
127.0.0.1 ijefcorp.test www.ijefcorp.test cms.ijefcorp.test s3.ijefcorp.test minio.ijefcorp.test pgadmin.ijefcorp.test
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

## Development Lokal (tanpa Docker penuh)

### Alur kerja harian (host dev)

```bash
# Terminal 1 — DB + MinIO di Docker
docker compose --env-file infra/.env.local -f infra/docker-compose.local.yml up -d postgres minio

# Terminal 2 — CMS + Frontend
npm run dev:all
```

### Build production (tanpa Docker)

```bash
npm run build
cd apps/cms && npm run start    # terminal 1
npm run start                   # terminal 2 (root)
```

### Lint frontend

```bash
npm run lint --workspace=frontend
```

---

## Docker (referensi)

### Services

| Service | Container | Akses (lokal) | Keterangan |
|---------|-----------|---------------|------------|
| `nginx` | `ijef-nginx` | 80 / 443 | Reverse proxy + TLS (mkcert / certbot) |
| `frontend` | `ijef-frontend` | https://ijefcorp.test | Next.js (internal 3000) |
| `cms` | `ijef-cms` | https://cms.ijefcorp.test | Strapi (internal 1337) |
| `postgres` | `ijef-postgres` | 5432 (forward) | PostgreSQL |
| `minio` | `ijef-minio` | s3 / minio subdomain | S3 + console via nginx |
| `pgadmin` | `ijef-pgadmin` | https://pgadmin.ijefcorp.test | Hanya stack lokal |
| `certbot` | `ijef-certbot` | — | Hanya stack produksi |

### Variabel penting (`infra/.env.local` / `.env.prod`)

| Variabel | Fungsi |
|----------|--------|
| `POSTGRES_DB`, `POSTGRES_USER`, `POSTGRES_PASSWORD` | Kredensial database |
| `MINIO_ROOT_USER`, `MINIO_ROOT_PASSWORD` | Kredensial MinIO |
| `APP_KEYS`, `JWT_SECRET`, `ADMIN_JWT_SECRET`, dll. | Secret Strapi |
| `SEED_DATA` | Auto-seed saat CMS start (`true` / `false`) |
| `STRAPI_PUBLIC_URL` | URL CMS untuk browser (`https://cms.ijefcorp.test`) |
| `STRAPI_INTERNAL_URL` | URL CMS dari container frontend (`http://cms:1337`) |
| `STRAPI_API_TOKEN` | Token API untuk preview draft & submit formulir kontak di frontend |
| `PREVIEW_SECRET` | Secret bersama CMS ↔ frontend (preview) |
| `NEXT_PUBLIC_SITE_URL` | URL publik website (`https://ijefcorp.test`) |
| `AWS_PUBLIC_URL` | URL publik MinIO (`https://s3.ijefcorp.test`) |
| `AWS_BUCKET` | Nama bucket MinIO (`ijefcorp`) |

Bucket MinIO dibuat otomatis saat container start (`infra/docker/minio/entrypoint.sh`).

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
| Contact Inquiries | Pesan formulir kontak (status: Baru / Dibaca / Ditanggapi) |
| Global Settings | Info perusahaan & sosial media |

**Tips:**
- Gunakan **Draft / Publish** untuk artikel dan program
- Field **Konten** di **Articles** dan **Programs** memakai **CKEditor** (HTML WYSIWYG), bukan Markdown — konten **per locale** (ID / EN / JP) terpisah; gambar bisa disisipkan dari Media Library
- Set **isFeatured** agar muncul di homepage
- Atur **displayOrder** untuk urutan tampilan
- Role **Content Admin** & **Developer** dibuat otomatis oleh seeder

### Preview artikel (Strapi Live Preview)

Preview memungkinkan editor melihat artikel (draft maupun published) di frontend sebelum go-live.

**Setup (sekali):**

1. Set `PREVIEW_SECRET` yang sama di CMS dan frontend (`infra/.env.local` atau `infra/.env.prod`).
2. Buat **API Token** di Strapi → Settings → API Tokens → **Custom** (disarankan): `find` **Article** + `create` **Contact Inquiry** — jangan pakai Full Access di production. Isi `STRAPI_API_TOKEN` di env infra.
3. Rebuild frontend:
   ```bash
   ./docker-helper.sh up -d --build --local frontend
   ```
4. Jika preview draft kosong, buat token baru — token salah/expired → Strapi **401**.

**Cara pakai:**

1. Buka **Content Manager → Articles** → pilih artikel & locale (ID / EN / JP).
2. **Simpan** perubahan.
3. Klik **Open preview** di panel kanan.
4. Draft tampil di `/news/[slug]` dengan banner kuning; tab Draft / Published di panel Strapi.
5. Tutup panel preview (✕) di Strapi untuk keluar dari preview mode di frontend.

**Catatan:**

- Banner pratinjau mengikuti **bahasa frontend** (locale dokumen), bukan bahasa UI admin Strapi.
- Konten HTML per locale independen — gambar/thumbnail di draft EN belum otomatis ada di locale ID.
- Setelah mengubah `AWS_*` atau rebuild frontend, pastikan gambar media memuat dari `https://s3.ijefcorp.test` (lokal).

### Webhook revalidation (cache frontend)

Frontend menyimpan respons Strapi dengan ISR (`revalidate` 60 detik). Agar perubahan CMS langsung terlihat, Strapi memanggil `POST /api/revalidate` saat konten disimpan.

**Setup (sekali):**

1. Set secret yang sama di env infra (CMS & frontend via Compose):
   ```env
   REVALIDATION_SECRET=change-me-revalidation-secret
   ```
2. Rebuild frontend: `./docker-helper.sh up -d --build --local frontend`
3. Strapi admin → **Settings → Global Settings → Webhooks** (opsional — webhook otomatis dibuat saat CMS start jika `REVALIDATION_SECRET` terisi):
   - **Name:** `Frontend revalidation`
   - **URL (Docker lokal):** `http://frontend:3000/api/revalidate` — **jangan** `https://ijefcorp.test` (dari container CMS domain itu mengarah ke `127.0.0.1` dan gagal)
   - **Headers:** `x-revalidation-secret` = nilai `REVALIDATION_SECRET` (sama persis)
   - **Events:** centang `entry.create`, `entry.update`, `entry.delete`, `entry.publish`, `entry.unpublish`

**Verifikasi:**

1. Edit **Pengaturan Global** (visi/misi) → **Simpan**
2. Refresh homepage — perubahan harus muncul tanpa menunggu ~5 menit

**Uji manual (opsional):**

```bash
curl -X POST 'https://ijefcorp.test/api/revalidate' \
  -H 'Content-Type: application/json' \
  -H 'x-revalidation-secret: change-me-revalidation-secret' \
  -d '{"event":"entry.update","uid":"api::global-setting.global-setting","entry":{}}'
```

---

## URL & Port Default

### Docker lokal (`ijefcorp.test`)

| Layanan | URL |
|---------|-----|
| Website | https://ijefcorp.test |
| Strapi Admin | https://cms.ijefcorp.test/admin |
| Strapi API | https://cms.ijefcorp.test/api |
| MinIO / S3 | https://s3.ijefcorp.test |
| MinIO Console | https://minio.ijefcorp.test |
| pgAdmin | https://pgadmin.ijefcorp.test |
| PostgreSQL | `localhost:5432` (forward) |

### Host dev (`npm run dev:all`)

| Layanan | URL |
|---------|-----|
| Website | http://localhost:3000 |
| Strapi Admin | http://localhost:1337/admin |
| Strapi API | http://localhost:1337/api |
| MinIO API | http://localhost:9000 |
| MinIO Console | http://localhost:9001 |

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

### Gambar media tidak muncul / icon rusak

- Pastikan `AWS_PUBLIC_URL` dan `AWS_BUCKET` konsisten di `infra/.env.local`.
- File harus bisa diakses: `curl -kI https://s3.ijefcorp.test/<bucket>/<file>`.
- Setelah mengubah env media, **rebuild frontend** (hostname gambar di-bake saat build Docker):
  ```bash
  ./docker-helper.sh up -d --build --local frontend
  ```
- Artikel seeder default **tanpa thumbnail** — upload manual di CMS.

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
