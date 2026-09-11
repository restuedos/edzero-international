# Code Review — EDZero International

**Diperbarui:** 18 Juni 2026  
**Scope:** Monorepo `edzero-international` (Next.js frontend + Strapi 5 CMS + infra Docker)

---

## Ringkasan

Monorepo terstruktur dengan pemisahan server/client jelas. Konten HTML disanitasi sebelum render. Formulir kontak lewat server action + `STRAPI_API_TOKEN`; public `create` Contact Inquiry dicabut. Admin CMS memakai CKEditor, customisasi Contact Inquiry, dan lapisan i18n admin yang besar (~4500 baris terjemahan vendored + patch DOM).

**Postur keamanan:** Hardening Juni 2026 (rate limit, honeypot, preview HMAC, sanitizer gambar, webhook revalidation) sudah diterapkan. Celah terbuka yang paling actionable: **integrasi CAPTCHA klien belum selesai** (4.22–4.23) dan **validasi URL mitra** (4.29).

Gunakan [qa-checklist.md](./qa-checklist.md) untuk QA ulang setelah perubahan.

---

## Temuan terbuka — keamanan & bug

| ID | Sev | Kategori | Ringkasan | File kunci |
|----|-----|----------|-----------|------------|
| **4.22** | High | bug | CAPTCHA server-side ada, **widget klien tidak di-wire**: `captchaToken` selalu `""`, script Turnstile/reCAPTCHA tidak pernah dimuat. Mengaktifkan CAPTCHA di Global Settings **memblokir semua submit**. | `ContactForm.tsx`, `captcha.ts` |
| **4.23** | High | dangerous | CAPTCHA **fail-open** saat `captchaEnabled=true` tapi `captchaSiteKey` atau `CAPTCHA_SECRET_KEY` kosong — `verifyContactCaptcha()` mengembalikan `true`. | `captcha.ts` |
| **4.24** | High | dangerous | Anti-abuse (honeypot, rate limit, CAPTCHA) hanya di server action Next.js. `POST /api/contact-inquiries` dengan `STRAPI_API_TOKEN` valid **melewati semua**. Mitigasi: token scoped minimal; pertimbangkan rate limit di CMS. | `contact/actions.ts`, `contact-inquiry.ts` |
| **4.25** | Med | best-practice | Rate limit **in-memory per proses** — tidak efektif saat scale horizontal atau restart. | `contact/actions.ts` |
| **4.26** | Med | dangerous | IP dari `X-Forwarded-For` pertama — aman di belakang nginx, **spoofable** jika frontend bisa diakses langsung. | `contact/actions.ts` |
| **4.27** | Med | bug | Open redirect: `exit-preview` menerima `?redirect=`; `startsWith('/')` loloskan `//evil.com`. | `app/api/exit-preview/route.ts` |
| **4.28** | Med | dangerous | Preview token di URL = bearer credential (TTL 5 menit, tanpa binding IP/session). Siapa pun dengan link dapat draft-mode cookie. | `preview-token.ts`, `app/api/preview/route.ts` |
| **4.29** | Med | dangerous | Field `website` mitra tanpa validasi `http(s):` — akun CMS kompromi → `javascript:` / phishing di klik. | `PartnerCard.tsx`, schema partner |
| **4.30** | Med | best-practice | Secret revalidation juga diterima via query `?secret=` — risiko bocor di log/history. | `verify-secret.ts` |
| **4.31** | Med | dangerous | Controller contact `create` tanpa honeypot/rate limit; bergantung sepenuhnya pada permission Strapi. | `contact-inquiry.ts`, `permissions.js` |
| **4.32** | Low | dangerous | `postMessage({ type: 'previewReady' }, '*')` ke parent frame mana pun. | `StrapiLivePreview.tsx` |
| **4.33** | Low | best-practice | Password admin seed hanya saat belum ada admin; ubah env `SEED_*_PASSWORD` **tidak** rotate akun existing. | `03-admin-users.js` |
| **4.34** | Low | best-practice | Perbandingan HMAC preview pakai `!==`, bukan `timingSafeEqual`. | `preview-token.ts` |
| **4.35** | Low | best-practice | Sanitizer rich text mengizinkan atribut `class` — residual risk dari konten CMS terpercaya. | `sanitize-html.ts` |

---

## Temuan terbuka — overengineering & redundansi

| ID | Sev | Kategori | Ringkasan | File kunci |
|----|-----|----------|-----------|------------|
| **4.36** | High | redundant | Copy marketing ada di **3 tempat**: seeders CMS, `messages.*.fallback`, `getFallback*()`. | `seeders/data/*`, `i18n/messages`, `fallbacks.ts` |
| **4.37** | High | redundant | Routing preview dipetakan terpisah di CMS (`preview.ts`) dan frontend (`preview-context.ts`) — komentar "keep in sync", tanpa kontrak shared. | `config/preview.ts`, `preview-context.ts` |
| **4.38** | Med | redundant | Logika preview token (type + HMAC) duplikat CMS/frontend; `apps/shared` belum dipakai. | `preview-token.ts` (×2) |
| **4.39** | Med | redundant | Validasi contact: Zod (i18n) vs manual (English) di CMS; limits JSON shared, rules/messages tidak. | `actions.ts`, `contact-inquiry.ts` |
| **4.40** | Med | redundant | `ALLOWED_LOCALES` hardcoded `id/en/ja` di controller; `locales.json` sudah ada. | `contact-inquiry.ts`, `locales.json` |
| **4.41** | Med | redundant | Kategori artikel: enum schema + `content-type-ui-labels.json` + frontend `ARTICLE_CATEGORIES` + `messages` — 4 sumber. | schema article, `article-categories.ts` |
| **4.42** | Low | redundant | `apps/shared` bukan npm workspace; hanya 3 JSON, import via path relatif/Docker COPY. | `apps/shared/*`, `package.json` |
| **4.43** | Crit | overengineered | `HardcodedAdminLocalePatch`: `MutationObserver` + `TreeWalker` ganti string English di DOM — rapuh saat upgrade Strapi. | `HardcodedAdminLocalePatch.tsx` |
| **4.44** | High | overengineered | `id-custom.ts` / `en-custom.ts` ~4500 baris vendored; banyak key masih English; biaya upgrade Strapi tinggi. | `translations/*-custom.ts` |
| **4.45** | High | overengineered | Stack enumeration i18n custom (`LocalizedEnumerationInput/Cell`, `labelConfig`, hook list-view) paralel dengan Strapi. | `admin/enumeration/*` |
| **4.46** | Med | overengineered | `CtbUiLocaleSync`: DOM scraping Content-Type Builder — selector rapuh. | `CtbUiLocaleSync.tsx` |
| **4.47** | Med | overengineered | Contact Inquiry: 6+ ekstensi admin (reply, locale picker, kolom, filter, row number). | `contact-inquiry-*.ts(x)` |
| **4.48** | Med | overengineered | `BalancedGrid`: algoritma row-balancing kustom (1–9 item, mobile/desktop) untuk 3 section; CSS Grid sederhana mungkin cukup. | `balanced-grid.ts`, `BalancedGrid.tsx` |
| **4.49** | High | overengineered | `strapiFetch` + preview overlay + fallback: pola `if (items) … if (useCmsFallbacks)` diulang di setiap modul API. | `strapi-fetch.ts`, `lib/api/*.ts` |
| **4.50** | Med | overengineered | Fallback helpers tersebar (`fallbacks.ts` vs `getFallback*` privat per file); settings hardcode alamat di luar messages. | `fallbacks.ts`, `lib/api/*.ts` |
| **4.51** | Med | overengineered | `messages/index.ts` ~1500 baris monolitik (types + 3 locale + fallback CMS). | `i18n/messages/index.ts` |
| **4.52** | Med | redundant | 11/12 content type pakai factory Strapi default tanpa customisasi (~33 file scaffold). | `src/api/*/` |
| **4.53** | Med | overengineered | Bootstrap 6 modul side-effect tiap start + seeding opsional. | `src/index.ts`, `bootstrap/*` |
| **4.54** | High | best-practice | `audit-translations.mjs`: regex rapuh, path `node_modules` hardcoded, **tanpa exit code non-zero**, tidak di CI. | `scripts/audit-translations.mjs` |
| **4.55** | Med | redundant | Logika scan duplikat antara `generate-id-translations.mjs` dan `audit-translations.mjs`. | `scripts/*.mjs` |
| **4.56** | High | overengineered | 3 compose file + `docker-helper.sh` 254 baris; blok service ~80% identik local/prod — risiko drift env. | `infra/docker-compose*.yml` |
| **4.57** | Med | overengineered | Local dev: TLS mkcert, 5 vhost nginx, pgAdmin custom entrypoint — berat untuk onboarding. | `infra/docker/nginx*.conf` |
| **4.58** | Med | best-practice | ~102 variabel env; README 774 baris — kompleksitas infra > kompleksitas app. | `infra/.env.*.example`, `README.md` |

---

## Temuan diterima / operasional (tidak diubah)

| ID | Catatan |
|----|---------|
| **4.6** | `strapiScript` inject JS dari CMS (pola Strapi live preview). Risiko diketahui. |
| **4.8** | Public `create` contact dicabut di seeder + migration; admin bisa re-enable lewat UI. |
| **4.20** | Animasi modal buka 1 detik — UX disetujui. |
| **4.21** | Draft Mode cookie domain-wide; preview hanya artikel draft, impact terbatas pada pengguna dengan cookie preview. |
| **4.25** | Rate limit in-memory — trade-off diterima untuk deploy single-instance. |

---

## Perbaikan selesai (referensi)

| ID | Perbaikan |
|----|-----------|
| 4.1 | Password default seeder & `.env.*.example` → `change-me` |
| 4.3 | Rate limit formulir kontak per IP (in-memory, 5/menit) |
| 4.4 | Scaffold CAPTCHA server-side + field Global Settings *(klien belum selesai — lihat 4.22)* |
| 4.5 | Preview secret tidak lagi di query string — token HMAC (TTL 5 menit) |
| 4.7 | Sanitizer `img[src]` dibatasi ke host media/S3 + path `/uploads/` |
| 4.10 | CORS duplikat dihapus |
| 4.11 | Prune rate-limit map saat `size > 500` |
| 4.12 | Pesan jelas saat preview gagal (token API kosong vs artikel tidak ditemukan) |
| 4.13 | Shared `contact-inquiry-limits.json` untuk Zod & CMS controller |
| 4.14 | `shouldSeedAdminUsers()` di `seed-flags.js` |
| 4.16 | Fallback locale-aware via `i18n/messages` + `i18n/fallbacks.ts` |
| 4.19 | Halaman detail `/programs/[slug]` server-rendered; `/programs` redirect ke `/#program` |
| — | Webhook revalidation + ISR fallback **60 detik** |
| — | Fallback galeri About: URL Unsplash stock |
| — | Floating news dihapus |
| — | Layout adaptif Why Japan / Why EDZero / Achievement via `BalancedGrid` |
| — | Field **`icon`** di Home Highlight (enum Lucide) |

---

## Catatan operasional

### Konten artikel & gambar (i18n)

- Field **`content`** CKEditor → per locale (ID / EN / JA).
- Field **`thumbnail`** → shared (satu untuk semua locale).
- Publish per locale; gambar di locale EN tidak otomatis muncul di frontend ID.

### CKEditor admin

- Konfigurasi di `admin/ckeditor-config.ts`; `setPluginConfig({ presets })` **harus array** `Preset[]`, bukan object.
- Fix terjemahan `id` ("Perbarui") hanya pada preset `defaultHtml`.

### Cache & revalidation (CMS → frontend)

- Frontend cache Strapi via ISR: **`revalidate: 60`** detik.
- Env wajib: `REVALIDATION_SECRET`, `FRONTEND_REVALIDATION_URL=http://frontend:3000/api/revalidate` (Docker).
- **Jangan** pakai `https://lpk.edzero.test/api/revalidate` dari container CMS.
- Bootstrap CMS otomatis membuat webhook **Frontend revalidation** saat start.

### Preview mode

- URL preview memakai token HMAC (`/api/preview?token=...`).
- Draft Mode cookie berlaku untuk seluruh domain `lpk.edzero.test`.
- **Known issue:** `exit-preview?redirect=//…` open redirect (4.27).

### Formulir kontak

- Submit: server action → `STRAPI_API_TOKEN` → `POST /api/contact-inquiries`.
- Rate limit: **per IP**, 5 submit/menit (in-memory).
- Honeypot field `website` — server-side only.
- CAPTCHA: **jangan aktifkan di prod** sebelum widget klien selesai (4.22).
- Token disarankan **Custom**: `create` Contact Inquiry + `find` Article.

### Home Highlight & galeri

- Icon enum Lucide di `apps/shared/home-highlight-icons.json`; entry lama perlu set icon manual.
- Galeri About kosong → 4 foto stock Unsplash; entry Gallery tanpa media valid → ikon rusak.

**Checklist QA:** [qa-checklist.md](./qa-checklist.md)

---

## Prioritas backlog

| Prioritas | Item | ID |
|-----------|------|-----|
| **P0** | Wire widget CAPTCHA klien; fail-closed saat misconfig | 4.22, 4.23 |
| **P1** | Validasi URL mitra (`http(s):` only) | 4.29 |
| **P1** | Fix open redirect exit-preview (`//` rejection) | 4.27 |
| **P1** | Prod: `SEED_DATA=false`, `SEED_ADMIN_USERS=false`, ganti password admin | 4.1, 4.33 |
| **P2** | Audit permission Public Strapi berkala | 4.8, 4.31 |
| **P2** | Subdomain preview terpisah (opsional) | 4.21, 4.28 |
| **P3** | Konsolidasi fallback/seed content ke satu paket shared | 4.36 |
| **P3** | Kurangi lapisan i18n admin (patch DOM, vendored translations) | 4.43–4.45 |
| **P3** | `audit-translations.mjs` → exit code + CI | 4.54 |

---

## Referensi file kunci

### Frontend

```
apps/frontend/src/lib/sanitize-html.ts
apps/frontend/src/lib/captcha.ts
apps/frontend/src/features/contact/ContactForm.tsx
apps/frontend/src/features/contact/actions.ts
apps/frontend/src/lib/preview-token.ts
apps/frontend/src/lib/api/strapi-fetch.ts
apps/frontend/src/lib/i18n/fallbacks.ts
apps/frontend/src/lib/layout/balanced-grid.ts
apps/frontend/src/components/cards/PartnerCard.tsx
apps/frontend/src/app/api/preview/route.ts
apps/frontend/src/app/api/exit-preview/route.ts
apps/frontend/src/app/api/revalidate/route.ts
```

### CMS

```
apps/cms/src/admin/HardcodedAdminLocalePatch.tsx
apps/cms/src/admin/translations/id-custom.ts
apps/cms/scripts/audit-translations.mjs
apps/cms/scripts/generate-id-translations.mjs
apps/cms/config/preview.ts
apps/cms/src/api/contact-inquiries/controllers/contact-inquiry.ts
apps/cms/database/seeders/lib/permissions.js
```

### Shared & infra

```
apps/shared/contact-inquiry-limits.json
apps/shared/locales.json
infra/docker-compose.yml
docker-helper.sh
```
