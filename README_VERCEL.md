# Panduan Deployment Portal Nilai Ujian SMP ke Vercel

Portal Nilai Ujian SMP kini berjalan **100% mandiri (tanpa Supabase atau database eksternal)**. Seluruh 143 data siswa Kelas 7, 8, dan 9 beserta nilai mata pelajaran Informatika dan Web Programming sudah tersimpan langsung di backend server dalam format terenkripsi (`scrypt` hash untuk validasi nama ibu kandung).

## 1. Struktur Folder Proyek
```text
├── api/
│   └── index.js                 # Vercel Serverless Function (dibangun otomatis dari lib/server/vercel-entry.ts)
├── lib/
│   └── server/
│       ├── app.ts               # Router API Express (autentikasi, siswa, admin, impor)
│       ├── crypto.ts            # Hashing scrypt, normalisasi nama ibu, token HMAC
│       ├── initial-records.ts   # Data terpadu 143 siswa & nilai (Kelas 7–9) dari CSV
│       ├── ranking.ts           # Perhitungan peringkat kompetisi per mapel & angkatan
│       ├── store.ts             # Penyimpanan data terpadu di server (tanpa database eksternal)
│       └── vercel-entry.ts      # Entry point sumber untuk Vercel Serverless Function
├── src/
│   ├── components/
│   │   ├── AdminDashboard.tsx   # Dashboard Admin (filter jenjang, peringkat, CRUD, impor/ekspor CSV/Excel)
│   │   ├── LoginView.tsx        # Halaman login Siswa & Admin
│   │   └── StudentDashboard.tsx # Dashboard Siswa berprivasi ketat
│   ├── lib/
│   │   ├── api.ts               # Klien HTTP API dengan Bearer token di memori
│   │   └── spreadsheet.ts       # Parser .xlsx / .csv & ekspor CSV
│   ├── App.tsx                  # Root SPA & manajemen sesi memori
│   ├── index.css                # Konfigurasi Tailwind CSS v4 & tipografi
│   ├── main.tsx
│   └── types.ts
├── .env.example                 # Contoh daftar Environment Variables
├── server.ts                    # Entry point Node/Express untuk dev lokal
├── vercel.json                  # Konfigurasi rewrite SPA & API Vercel
└── package.json
```

## 2. Deploy ke Vercel melalui GitHub
1. Push seluruh proyek ke repository GitHub Anda (jangan sertakan file `.env` atau `.env.local`).
2. Buka dashboard [Vercel](https://vercel.com), klik **Add New Project**, lalu pilih repository GitHub tersebut.
3. Framework Preset akan otomatis terdeteksi sebagai **Vite** (`Build Command: npm run build`, `Output Directory: dist`).
4. Buka bagian **Environment Variables** sebelum klik **Deploy**, lalu tambahkan variabel berikut agar akun Admin dan token sesi konsisten di seluruh instance Vercel:
   - `ADMIN_USERNAME` = Username admin pilihan Anda
   - `ADMIN_PASSWORD` = Password admin pilihan Anda
   - `SESSION_SECRET` *(opsional)* = String acak panjang untuk penandatanganan token sesi
5. Klik **Deploy**. Setelah selesai, siswa dapat langsung login menggunakan NISN dan Nama Ibu Kandung tanpa perlu konfigurasi database eksternal apa pun.

> **Catatan Impor CSV/Excel:** Data awal 143 siswa dari CSV tersimpan permanen di kode server (`lib/server/initial-records.ts`). Perubahan manual atau impor CSV baru melalui dashboard Admin berlaku selama sesi server aktif; gunakan tombol **Ekspor CSV** jika ingin mengunduh salinan terbaru.
