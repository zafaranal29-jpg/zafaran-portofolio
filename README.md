# Zafaran — Portfolio

Portofolio personal untuk **M Hafidz Al Zafaran** (Zafaran) — Web Developer & UI/UX Designer, mahasiswa Teknik Informatika Universitas Esa Unggul.

Dibangun di atas template open-source **FIQTOR portfolio** (React 19 + TypeScript + Vite), lalu di-rebranding dan dilokalkan ke Bahasa Indonesia dengan konten personal. Lisensi MIT — copyright asli tetap ada di `LICENSE`.

## Jalankan lokal

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build -> dist/
npm run preview   # serve hasil build
```

Butuh Node 20+.

## Edit konten

Semua konten ada di file TS biasa — tanpa perlu menyentuh komponen:

- `src/config/Identity.ts` — nama, role, email, WhatsApp, sosial media, domain.
- `src/data/projects.ts` — daftar proyek (judul, deskripsi, tag, gambar, link).
- `src/data/site.ts` — stack skill, FAQ, riwayat karier, linktree.
- `src/config/Seo.ts` — judul halaman, deskripsi, structured data.

## Deploy ke Vercel

1. Push repo ini ke GitHub.
2. Di Vercel: **Add New -> Project -> Import** repo GitHub-nya.
3. Vercel auto-detect Vite. Build command `npm run build`, output `dist` (sudah diatur di `vercel.json`).
4. Kalau subdomain project-nya bukan `zafaran`, update `VITE_DOMAIN` di `vercel.json`, `.env`, dan `SITE_ORIGIN` di `src/config/Identity.ts`.

## Catatan

- Tanpa backend — situsnya full static. Form kontak membuka WhatsApp yang sudah terisi pesan (tanpa server email).
- Tombol CV tampil "Segera hadir" sampai ada PDF di `public/pdf/cv.pdf`.
