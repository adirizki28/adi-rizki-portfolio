# Adi Rizki Kurniawan — UI/UX & Brand Portfolio

Portofolio personal **Light Humanist Simple** (Bilingual **ID | EN**) yang dibangun dari desain Figma dengan fokus pada dua sisi: **kemudahan pengguna** dan **kerapian file untuk developer**.

## Tech Stack
- **Framework:** Next.js (App Router, TypeScript)
- **Styling:** Tailwind CSS v4 + **shadcn/ui Custom** (`Button`, `Badge`, `Card`)
- **Database:** Supabase (`projects`, `experiences`, `faqs`, `contact_messages` + RLS)
- **Font:** Plus Jakarta Sans (`next/font/google`)
- **Hosting Target:** Hostinger (Node.js / VPS) via GitHub

---

## 1. Menjalankan Secara Lokal

```bash
npm install
cp .env.example .env.local
npm run dev
```

Buka `http://localhost:3000`. Aplikasi tetap berjalan penuh menggunakan data seed bilingual lokal (`src/data/portfolio.ts`) meskipun kredensial Supabase belum diisi.

---

## 2. Setup Database Supabase

1. Buat project baru di [Supabase Dashboard](https://supabase.com/dashboard).
2. Buka **SQL Editor** → salin & jalankan seluruh isi file [`supabase/schema.sql`](./supabase/schema.sql).
3. Buka **Settings → API**, lalu isi `.env.local`:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://<project-id>.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=<anon-public-key>
   ```
4. Form **Kirim Pesan** di footer (`/api/contact`) otomatis menyimpan pesan masuk ke tabel `public.contact_messages`.

---

## 3. Push ke GitHub Repository

```bash
git remote add origin https://github.com/<username>/<repo-name>.git
git branch -M main
git push -u origin main
```

---

## 4. Deploy ke Hostinger

### Opsi A — Hostinger Node.js Web App (Business / Cloud)
1. Hubungkan repository GitHub di **hPanel → Websites → Add Website → Node.js Apps**.
2. Set Environment Variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `NEXT_PUBLIC_SITE_URL` (domain Anda)
3. Build Command: `npm run build`
4. Start Command: `npm run start`

### Opsi B — Hostinger VPS (Ubuntu + PM2 + Nginx)
```bash
git clone https://github.com/<username>/<repo-name>.git
cd <repo-name>
npm install
npm run build
pm2 start npm --name "portfolio" -- start
```
Arahkan reverse proxy Nginx ke `http://localhost:3000`.

---

## Checklist Sebelum Melamar
- [ ] Ganti `adirizkikurniawan@email.com` di `src/components/footer.tsx` dengan email aktif.
- [ ] Masukkan file CV PDF ke `public/cv-adi-rizki.pdf` dan ubah href `#cv-link` menjadi `/cv-adi-rizki.pdf`.
- [ ] Tambahkan screenshot proyek lainnya (**Desa Pasirsuren**, **Showroom Bati Jaya**, **THICKR**) ke `public/images/` dan isi properti `image` di `src/data/portfolio.ts`.
