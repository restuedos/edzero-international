# Checklist QA — EDZero International

**Diperbarui:** 18 Juni 2026  
**Lingkup:** QA ulang semua fitur (frontend + CMS + infra lokal)

Centang `[ ]` → `[x]` saat lulus. Catat tanggal, tester, dan catatan di kolom **Hasil** jika perlu.

**Sinkron review (18 Juni):** Item bertanda `[ ]` di §5.7, §5.12–5.13, §14 belum lulus atau belum relevan (CAPTCHA klien belum di-wire — lihat [code-review.md §4.22](./code-review.md)). Item `[x]` lain tidak dibatalkan kecuali konflik eksplisit dengan temuan terbuka.

**Persiapan wajib sebelum mulai:**

```bash
./docker-helper.sh up -d --build --local
```

| URL | Peran |
|-----|--------|
| https://lpk.edzero.test | Frontend |
| https://cms.edzero.test/admin | CMS |
| `infra/.env.local` | `STRAPI_API_TOKEN`, `PREVIEW_SECRET`, `REVALIDATION_SECRET` terisi |

---

## 0. Persiapan & infrastruktur

| # | Skenario | Langkah | Ekspektasi | Hasil |
|---|----------|---------|------------|-------|
| 0.1 | Stack Docker | `./docker-helper.sh up -d --build --local` | Semua container healthy, tanpa error fatal | [x] |
| 0.2 | Frontend | Buka https://lpk.edzero.test | Homepage tampil | [x] |
| 0.3 | CMS login | Buka https://cms.edzero.test/admin → login | Masuk ke dashboard | [x] |
| 0.4 | Env token | Cek `STRAPI_API_TOKEN` di `infra/.env.local` | Terisi (scoped: create Contact Inquiry + find Article) | [x] |
| 0.5 | Preview secret | Cek `PREVIEW_SECRET` sama di CMS & frontend env | Nilai identik | [x] |
| 0.6 | Revalidation secret | Cek `REVALIDATION_SECRET` + `FRONTEND_REVALIDATION_URL` di `infra/.env.local` | Secret terisi; URL = `http://frontend:3000/api/revalidate` | [x] |
| 0.7 | Webhook CMS | CMS → Settings → Webhooks | Entry **Frontend revalidation** enabled, URL internal Docker | [x] |
| 0.8 | Build CMS | `npm run build --workspace=cms` | Sukses (schema Home Highlight + icon) | [ ] |
| 0.9 | Build frontend | `npm run build --workspace=frontend` | TypeScript OK (`BalancedGrid`, lucide-icons) | [ ] |

---

## 1. Internasionalisasi (frontend)

| # | Skenario | Langkah | Ekspektasi | Hasil |
|---|----------|---------|------------|-------|
| 1.1 | Switcher ID | Klik locale **ID** di navbar | Teks UI berbahasa Indonesia | [x] |
| 1.2 | Switcher EN | Klik locale **EN** | Teks UI berbahasa Inggris | [x] |
| 1.3 | Switcher JA | Klik locale **JA** | Teks UI berbahasa Jepang | [x] |
| 1.4 | Persistensi | Ganti locale → refresh halaman | Locale tetap sesuai pilihan (cookie) | [x] |
| 1.5 | Konten per locale | Artikel/program dengan konten ID & EN berbeda | Halaman menampilkan konten locale aktif | [x] |
| 1.6 | 404 | Buka URL tidak ada | Halaman not-found sesuai locale | [x] |

---

## 2. Beranda (homepage)

### 2.1 Hero & banner

| # | Skenario | Langkah | Ekspektasi | Hasil |
|---|----------|---------|------------|-------|
| 2.1.1 | Banner aktif | CMS → Banners → pastikan ada banner aktif | Hero tampil di beranda | [x] |
| 2.1.2 | CTA banner | Klik tombol CTA hero | Navigasi ke target (mis. `/#program`) | [x] |
| 2.1.3 | Gambar hero | Banner dengan gambar | Gambar load dari media/S3 | [x] |

### 2.2 Section About EDZero

| # | Skenario | Langkah | Ekspektasi | Hasil |
|---|----------|---------|------------|-------|
| 2.2.1 | Visi & misi | Edit visi/misi di Global Settings → Simpan → refresh `#about-edzero` | Perubahan langsung terlihat (webhook) | [x] |
| 2.2.2 | Galeri fallback | Gallery CMS kosong → refresh `#about-edzero` | 4 foto stock Unsplash tampil (bukan ikon rusak) | [x] |
| 2.2.3 | Ganti galeri | CMS → Gallery → ganti gambar → publish → refresh | Gambar baru tampil setelah refresh | [x] |
| 2.2.4 | Urutan galeri | Atur `displayOrder` di Gallery | Urutan foto sesuai CMS | [x] |

### 2.3 Journey / layanan (homepage)

| # | Skenario | Langkah | Ekspektasi | Hasil |
|---|----------|---------|------------|-------|
| 2.3.1 | Service steps | Scroll ke section layanan | Step journey tampil | [x] |
| 2.3.2 | Modal step | Klik salah satu step | Modal slide-up ~1 detik, konten tampil | [x] |
| 2.3.3 | Tutup modal | Tutup dengan ✕ | Tutup ~0,3 detik, tanpa artefak visual | [x] |
| 2.3.4 | Aria-label modal | Buka modal, locale EN/JA | Tombol ✕ aria-label = Close / 閉じる / Tutup | [x] |

### 2.4 Program (homepage)

| # | Skenario | Langkah | Ekspektasi | Hasil |
|---|----------|---------|------------|-------|
| 2.4.1 | Daftar program | Scroll ke `#program` | Program featured tampil | [x] |
| 2.4.2 | Modal program | Klik kartu program | Modal buka, excerpt + konten HTML tampil | [x] |
| 2.4.3 | HTML program | Program dengan konten CKEditor (heading, list, link) | Render benar, aman | [x] |
| 2.4.4 | Tutup modal program | Tutup modal | Animasi tutup halus | [x] |

### 2.5 Section lain (homepage)

| # | Skenario | Langkah | Ekspektasi | Hasil |
|---|----------|---------|------------|-------|
| 2.5.1 | Why Japan / Why EDZero | Scroll section terkait | Konten tampil dari CMS atau fallback | [x] |
| 2.5.2 | Stats (Achievement) | Section `#achievement` | Angka/label tampil (CMS atau fallback) | [x] |
| 2.5.3 | Partners | Section mitra | Logo/nama mitra tampil | [x] |
| 2.5.4 | Testimonials | Section testimoni | Kutipan tampil | [x] |
| 2.5.5 | News | Section berita | Artikel terbaru tampil | [x] |
| 2.5.6 | Join Us / CTA | Section CTA bawah | Banner & tombol kontak berfungsi | [x] |
| 2.5.7 | Why Japan layout | 3 item default, desktop | 3 kolom seimbang | [x] |
| 2.5.8 | Why EDZero layout | 7 item default, desktop | Baris 4 + baris 3 terpusat | [x] |
| 2.5.9 | Achievement layout | 4 stat default, lg+ | 1 baris 4 kolom; tablet 2×2 | [x] |
| 2.5.10 | Icon Home Highlight | CMS → Home Highlight → set **Icon** → Simpan → refresh | Icon tampil di kartu Why Japan / Why EDZero | [x] |
| 2.5.11 | Tanpa floating news | Scroll homepage penuh | **Tidak** ada widget berita mengambang di kiri bawah | [x] |

---

## 3. Halaman statis

### 3.1 Tentang (`/about`)

| # | Skenario | Langkah | Ekspektasi | Hasil |
|---|----------|---------|------------|-------|
| 3.1.1 | Page load | Buka `/about` | Hero + visi/misi tampil | [x] |
| 3.1.2 | Tim founder | Section founder | Kartu tim founder tampil | [x] |
| 3.1.3 | Tim Indonesia & Jepang | Section tim | Anggota per departemen tampil | [x] |
| 3.1.4 | CTA | Klik CTA di bawah | Navigasi ke kontak atau target yang benar | [x] |

### 3.2 Layanan (`/services`)

| # | Skenario | Langkah | Ekspektasi | Hasil |
|---|----------|---------|------------|-------|
| 3.2.1 | Page load | Buka `/services` | Judul & deskripsi layanan tampil | [x] |
| 3.2.2 | Service steps | Klik step layanan | Modal journey sama seperti homepage | [x] |

### 3.3 Mitra (`/partners`)

| # | Skenario | Langkah | Ekspektasi | Hasil |
|---|----------|---------|------------|-------|
| 3.3.1 | Daftar mitra | Buka `/partners` | Semua mitra published tampil | [x] |
| 3.3.2 | Logo/gambar | Mitra dengan gambar | Media load benar | [x] |
| 3.3.3 | URL mitra aman | Mitra dengan `website` valid `https://…` | Link buka tab baru; URL `javascript:` / skema non-http ditolak atau tidak dirender | [ ] |

### 3.4 Program (`/programs`, `/programs/[slug]`)

| # | Skenario | Langkah | Ekspektasi | Hasil |
|---|----------|---------|------------|-------|
| 3.4.1 | `/programs` | Buka `/programs` | Redirect ke `/#program` | [ ] |
| 3.4.2 | `/programs/[slug]` | Buka slug program valid (mis. `tokutei-ginou`) | Halaman detail program tampil (judul, konten, CTA konsultasi) | [x] |
| 3.4.3 | Menu navigasi | Klik **Program** di navbar/footer | Mengarah ke `/#program`, bukan `/programs` | [x] |
| 3.4.4 | Slug tidak ada | Buka `/programs/slug-tidak-ada` | Halaman 404 | [x] |

---

## 4. Berita & artikel

### 4.1 List berita (`/news`)

| # | Skenario | Langkah | Ekspektasi | Hasil |
|---|----------|---------|------------|-------|
| 4.1.1 | List artikel | Buka `/news` | Artikel published tampil | [x] |
| 4.1.2 | Filter kategori | (jika ada UI filter) Pilih kategori | List terfilter | [x] |
| 4.1.3 | Locale | Ganti ID → EN → JA | List mengikuti locale aktif | [x] |

### 4.2 Detail artikel (`/news/[slug]`)

| # | Skenario | Langkah | Ekspektasi | Hasil |
|---|----------|---------|------------|-------|
| 4.2.1 | Konten HTML | Buka artikel dengan konten CKEditor | Heading, list, link render benar | [x] |
| 4.2.2 | Thumbnail hero | Artikel dengan gambar mini | Hero image di atas artikel tampil | [x] |
| 4.2.3 | Locale EN vs ID | Konten/gambar hanya di locale EN | EN tampil gambar; ID hanya jika locale ID juga punya konten | [x] |
| 4.2.4 | Artikel lama | Buka artikel seed lama | HTML `<p>…</p>` masih terbaca | [x] |
| 4.2.5 | Slug tidak ada | Buka slug invalid | 404 / not-found | [x] |

### 4.3 Keamanan HTML artikel

| # | Skenario | Langkah | Ekspektasi | Hasil |
|---|----------|---------|------------|-------|
| 4.3.1 | XSS script | (Opsional) Paste `<script>alert(1)</script>` di CKEditor → publish → buka frontend | Script **tidak** jalan | [x] |
| 4.3.2 | Link eksternal | Artikel dengan link `target="_blank"` | Link punya `rel=noopener` (inspect HTML) | [x] |

---

## 5. Formulir kontak (`/contact`)

| # | Skenario | Langkah | Ekspektasi | Hasil |
|---|----------|---------|------------|-------|
| 5.1 | Submit normal | Isi form valid → Kirim | Pesan sukses sesuai locale | [x] |
| 5.2 | Entry di CMS | CMS → Contact Inquiry | Entry baru muncul | [x] |
| 5.3 | Status default | Lihat entry baru | **Baru** (bukan Published) | [x] |
| 5.4 | `visitorLocale` | Submit dari locale EN | Field visitor locale = `en` di CMS | [x] |
| 5.5 | Validasi panjang | Field sangat panjang | Error validasi, tidak crash | [x] |
| 5.6 | Pesan error i18n | Ganti locale → submit invalid | Pesan error sesuai bahasa | [x] |
| 5.7 | Honeypot | Isi field hidden `website` (DevTools) | Submit ditolak | [ ] |
| 5.8 | Bypass API publik | POST langsung ke `/api/contact-inquiries` tanpa token | 403/401, tidak create | [x] |
| 5.9 | Tanpa token env | Kosongkan `STRAPI_API_TOKEN` → rebuild frontend → submit | Form gagal gracefully | [x] |
| 5.10 | Rate limit | Submit >5× dalam 1 menit (IP sama) | Pesan rate limit | [x] |
| 5.11 | Google Maps embed | Global Settings: embed Maps valid | Peta tampil di `/contact` | [x] |
| 5.12 | CAPTCHA (opsional) | Global Settings: `captchaEnabled=false` (default) | Form submit normal tanpa widget | [ ] |
| 5.13 | CAPTCHA aktif | Set `captchaEnabled` + site key + `CAPTCHA_SECRET_KEY` di env | Submit tanpa token ditolak; dengan token berhasil | [ ] |
| 5.14 | Maps invalid | Embed non-Google / script | Tidak dirender / kosong | [x] |

---

## 6. Live Preview & Draft Mode

| # | Skenario | Langkah | Ekspektasi | Hasil |
|---|----------|---------|------------|-------|
| 6.1 | Preview draft | CMS → Artikel → Preview (DRAF) | Konten draft + banner preview di frontend | [x] |
| 6.2 | Preview published | Tab DITERBITKAN di panel preview CMS | Konten published tampil | [x] |
| 6.3 | Keluar preview | Klik **Keluar pratinjau** di banner | Banner hilang, navigasi normal | [x] |
| 6.4 | Tutup panel CMS | Klik ✕ di CMS (tutup iframe) → refresh frontend | Draft mode mati | [x] |
| 6.5 | Tab terpisah | Preview CMS terbuka + tab baru `lpk.edzero.test` | Banner bisa muncul di tab lain (expected) | [x] |
| 6.6 | Preview tanpa token API | Draft mode aktif, `STRAPI_API_TOKEN` kosong, buka artikel | Pesan jelas (bukan 404 generik) | [x] |
| 6.7 | Exit preview redirect | Buka `/api/exit-preview?redirect=//example.com` | Redirect ke `/` (bukan off-site); lihat temuan 4.27 | [ ] |

---

## 6b. Webhook revalidation (cache CMS → frontend)

| # | Skenario | Langkah | Ekspektasi | Hasil |
|---|----------|---------|------------|-------|
| 6b.1 | Endpoint manual | `curl -X POST https://lpk.edzero.test/api/revalidate` + header `x-revalidation-secret` + body `entry.update` global-setting | JSON `revalidated: true`, tags `settings` | [x] |
| 6b.2 | Global Settings | Edit visi/misi → Simpan → refresh homepage | Teks baru langsung tampil | [x] |
| 6b.3 | Banner | Edit banner aktif → Simpan → refresh `/` | Hero berubah setelah refresh | [x] |
| 6b.4 | Fallback ISR | (Opsional) Matikan webhook sementara → edit → tunggu ≤60 detik | Perubahan muncul tanpa restart frontend | [x] |
| 6b.5 | Secret salah | Webhook/header secret tidak cocok | Frontend log 401; cache tidak invalidate | [x] |

---

## 7. CMS — CKEditor (Artikel & Program)

| # | Skenario | Langkah | Ekspektasi | Hasil |
|---|----------|---------|------------|-------|
| 7.1 | Editor Article | CMS → Artikel → buat/edit | Field **Konten** = CKEditor WYSIWYG | [x] |
| 7.2 | Editor Program | CMS → Program → buat/edit | Field **Konten** = CKEditor WYSIWYG | [x] |
| 7.3 | Toolbar HTML | Bold, heading, list, link | Output HTML (bukan Markdown) | [x] |
| 7.4 | Insert gambar | Insert image dari Media Library | Gambar tampil di editor & frontend (locale sama) | [x] |
| 7.5 | Publish | Save → Publish | Frontend menampilkan perubahan | [x] |
| 7.6 | Terjemahan ID | Locale admin ID, toolbar CKEditor | Tombol "Perbarui" (bukan typo "PErbarui") | [x] |
| 7.7 | Admin panel load | Buka CMS setelah rebuild | Tidak white screen / error JS | [x] |

---

## 8. CMS — Contact Inquiry (admin)

| # | Skenario | Langkah | Ekspektasi | Hasil |
|---|----------|---------|------------|-------|
| 8.1 | List status | List Contact Inquiry | Kolom Status = Baru/Dibaca/Ditanggapi | [x] |
| 8.2 | Filter status | Filter by status | Opsi: Baru / Dibaca / Ditanggapi | [x] |
| 8.3 | Ubah status | Edit entry → Dibaca → save | Status tersimpan | [x] |
| 8.4 | Filter locale default | Buka list tanpa ubah picker | **Semua bahasa** terlihat (semua inquiry) | [x] |
| 8.5 | Filter locale ID | Pilih Indonesian (id) | Hanya inquiry `visitorLocale=id` | [ ] |
| 8.6 | Reply WhatsApp | Edit inquiry → tombol WhatsApp | Link `wa.me` terbuka, teks prefilled | [x] |
| 8.7 | Reply Email | Edit inquiry → tombol Email | `mailto:` terbuka, subjek & isi prefilled | [x] |
| 8.8 | Notifikasi hapus | Hapus entry dari list | Toast **"Berhasil dihapus."** (bukan campuran EN) | [x] |

---

## 9. CMS — Admin umum & lokalisasi

| # | Skenario | Langkah | Ekspektasi | Hasil |
|---|----------|---------|------------|-------|
| 9.1 | Bahasa admin ID | Profil → Bahasa antarmuka = Indonesia | UI admin berbahasa Indonesia konsisten | [ ] |
| 9.2 | Bahasa admin EN | Profil → English | UI admin berbahasa Inggris | [ ] |
| 9.3 | Label kategori artikel | List artikel, locale admin ID | Kategori: Blog, Pengumuman, … (bukan slug mentah) | [ ] |
| 9.4 | Kolom No | List collection types | Kolom **No** (bukan ID mentah) | [ ] |
| 9.5 | Label tipe konten | Sidebar Content Manager | Nama ID: Galeri, Artikel, Program, … | [ ] |
| 9.6 | Draf & terbit | Edit artikel | Tab/label: Draf, Diterbitkan, Terbitkan | [ ] |
| 9.7 | CMS restart | Restart container `edzero-cms` | Tidak 502; migrations OK | [ ] |
| 9.8 | Media upload | Upload gambar ke Media Library | File tampil; URL S3/MinIO valid | [ ] |

---

## 10. CMS — Konten lain (smoke test)

| # | Skenario | Langkah | Ekspektasi | Hasil |
|---|----------|---------|------------|-------|
| 10.1 | Programs | CRUD + publish program | Tampil di homepage `#program` | [ ] |
| 10.2 | Banners | CRUD banner aktif | Tampil di hero | [ ] |
| 10.3 | Teams | CRUD tim | Tampil di `/about` | [ ] |
| 10.4 | Partners | CRUD mitra | Tampil di `/partners` & homepage | [ ] |
| 10.5 | Testimonials | CRUD testimoni | Tampil di homepage | [ ] |
| 10.6 | Global Settings | Edit deskripsi perusahaan, visi/misi, sosial media | Tampil di footer/contact/homepage setelah Simpan + refresh | [ ] |
| 10.7 | Service Steps | CRUD step | Tampil di homepage & `/services` | [ ] |
| 10.8 | Stats | CRUD statistik | Tampil di `#achievement` dengan layout seimbang | [ ] |
| 10.9 | Home Highlights | CRUD Why Japan / Why EDZero + pilih **Icon** | Tampil di homepage; icon sesuai CMS | [ ] |

---

## 11. Resilience & fallback

| # | Skenario | Langkah | Ekspektasi | Hasil |
|---|----------|---------|------------|-------|
| 11.1 | CMS down | Stop `edzero-cms` sementara → buka frontend | Fallback data, tidak blank/error fatal | [ ] |
| 11.2 | Log error | Saat CMS down, cek log `edzero-frontend` | Ada `[strapiFetch]` error log | [ ] |
| 11.3 | CMS up lagi | Start `edzero-cms` → refresh | Konten live kembali | [ ] |

---

## 12. SEO & teknis frontend

| # | Skenario | Langkah | Ekspektasi | Hasil |
|---|----------|---------|------------|-------|
| 12.1 | Sitemap | Buka `/sitemap.xml` | URL halaman statis + artikel + program | [ ] |
| 12.2 | Robots | Buka `/robots.txt` | Valid | [ ] |
| 12.3 | Metadata | View source halaman beranda | Title, description ada | [ ] |
| 12.4 | Responsif | Resize mobile / tablet; cek Why Japan, Why EDZero, Achievement | Layout tidak pecah; grid adaptif tetap rapi | [ ] |

---

## 13. Production readiness (sebelum go-live)

| # | Item | Ekspektasi | Hasil |
|---|------|------------|-------|
| 13.1 | `SEED_DATA=false` | Setelah bootstrap pertama | [ ] |
| 13.2 | `SEED_ADMIN_USERS=false` | Tidak re-seed admin | [ ] |
| 13.3 | Password admin | Diganti dari default seed | [ ] |
| 13.4 | Secrets production | `STRAPI_API_TOKEN` scoped, `PREVIEW_SECRET`, `REVALIDATION_SECRET`, DB, MinIO | [ ] |
| 13.5 | Domain & TLS | `lpk.edzero.co.id`, cms, s3 | [ ] |
| 13.6 | Permission publik | Public tidak bisa `create` Contact Inquiry | [ ] |

---

## 14. Temuan review 18 Juni (belum diperbaiki)

| # | Skenario | Langkah | Ekspektasi | Hasil |
|---|----------|---------|------------|-------|
| 14.1 | Audit terjemahan | `npm run translations:audit --workspace=cms` | Exit code 0 atau laporan actionable; tidak crash path `node_modules` | [ ] |
| 14.2 | Build CMS | `npm run build --workspace=cms` | Sukses tanpa error TypeScript/admin bundle | [ ] |
| 14.3 | Build frontend | `npm run build --workspace=frontend` | Sukses; tidak ada error type | [ ] |
| 14.4 | CAPTCHA fail-closed | `captchaEnabled=true`, kosongkan `CAPTCHA_SECRET_KEY` → submit | Submit **ditolak** (bukan lolos diam-diam); lihat 4.23 | [ ] |

---

## Ringkasan progres

| Fitur | Total | Lulus | Catatan |
|-------|-------|-------|---------|
| 0. Persiapan | 9 | 7 | Build 0.8–0.9 belum |
| 1. i18n frontend | 6 | 6 | |
| 2. Beranda | 26 | 26 | |
| 3. Halaman statis | 13 | 11 | +3.3.3 URL mitra; 3.4.1 redirect belum |
| 4. Berita | 10 | 10 | |
| 5. Kontak | 14 | 11 | Honeypot & CAPTCHA belum |
| 6. Live Preview | 7 | 6 | 6.7 redirect hardening belum |
| 6b. Webhook revalidation | 5 | 5 | |
| 7. CKEditor | 7 | 7 | |
| 8. Contact Inquiry admin | 8 | 7 | 8.5 filter locale belum |
| 9. CMS admin umum | 8 | 0 | |
| 10. Konten CMS lain | 9 | 0 | |
| 11. Resilience | 3 | 0 | |
| 12. SEO & teknis | 4 | 0 | |
| 13. Production | 6 | 0 | |
| 14. Review 18 Juni | 4 | 0 | Temuan terbuka code-review |
| **Total** | **139** | **96** | |

---

## Referensi

- Temuan teknis terbuka: [code-review.md](./code-review.md)
- Panduan CMS: [README.md](../README.md#cms--panduan-singkat)
