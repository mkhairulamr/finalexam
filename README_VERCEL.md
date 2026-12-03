# Panduan Deployment Portal Nilai Ujian SMP ke Vercel & Supabase

## 1. Struktur Folder Proyek
```text
├── api/
│   └── [...route].ts            # Vercel Serverless Function untuk seluruh endpoint /api/*
├── lib/
│   └── server/
│       ├── app.ts               # Router API Express (autentikasi, siswa, admin, impor)
│       ├── crypto.ts            # Hashing scrypt, normalisasi nama ibu, token HMAC
│       ├── ranking.ts           # Perhitungan peringkat kompetisi per mapel & angkatan
│       └── store.ts             # Adapter database Supabase PostgreSQL & mode preview memori
├── src/
│   ├── components/
│   │   ├── AdminDashboard.tsx   # Dashboard Admin (filter jenjang, peringkat, CRUD, impor CSV/Excel)
│   │   ├── LoginView.tsx        # Halaman login Siswa & Admin (+ aktivasi awal admin)
│   │   └── StudentDashboard.tsx # Dashboard Siswa berprivasi ketat
│   ├── lib/
│   │   ├── api.ts               # Klien HTTP API dengan Bearer token di memori
│   │   └── spreadsheet.ts       # Parser .xlsx / .csv & generator template CSV
│   ├── App.tsx                  # Root SPA & manajemen sesi memori
│   ├── index.css                # Konfigurasi Tailwind CSS v4 & tipografi
│   ├── main.tsx
│   └── types.ts
├── supabase/
│   └── schema.sql               # Skema SQL PostgreSQL, RLS ketat, & data dummy Kelas 7–9
├── .env.example                 # Contoh daftar Environment Variables
├── server.ts                    # Entry point Node/Express untuk dev lokal
├── vercel.json                  # Konfigurasi rewrite SPA & API Vercel
└── package.json
```

## 2. Pengaturan Database Supabase
1. Buat proyek baru di [Supabase](https://supabase.com).
2. Buka **SQL Editor** -> **New Query**, salin seluruh isi `supabase/schema.sql`, lalu klik **Run**.
3. Masuk ke **Project Settings** -> **API** dan catat:
   - `Project URL` (`SUPABASE_URL`)
   - `anon public` key (`SUPABASE_ANON_KEY`)
   - `service_role secret` key (`SUPABASE_SERVICE_ROLE_KEY`)

## 3. Deploy ke Vercel melalui GitHub
1. Push seluruh proyek ke repository GitHub Anda (jangan sertakan file `.env` atau `.env.local`).
2. Buka dashboard [Vercel](https://vercel.com), klik **Add New Project**, lalu pilih repository GitHub tersebut.
3. Framework Preset akan otomatis terdeteksi sebagai **Vite** (`Build Command: npm run build`, `Output Directory: dist`).
4. Buka bagian **Environment Variables** sebelum klik **Deploy**, lalu tambahkan variabel berikut:
   - `SUPABASE_URL` = Project URL Supabase Anda
   - `SUPABASE_ANON_KEY` = Anon Public Key Supabase Anda
   - `SUPABASE_SERVICE_ROLE_KEY` = Service Role Secret Key Supabase Anda *(khusus server)*
   - `ADMIN_USERNAME` = Username admin pilihan Anda
   - `ADMIN_PASSWORD` = Password admin pilihan Anda
5. Klik **Deploy**. Setelah selesai, seluruh rute `/api/*` berjalan sebagai Vercel Serverless Functions dan refresh halaman di rute apa pun aman dari error 404 berkat `vercel.json`.
