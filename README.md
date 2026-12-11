# Tokoku Web

Frontend untuk backend [tokoku](../tokoku), aplikasi kasir multi-usaha. Stack dan pola kode mengikuti `web-application` (SPMB):

- Next.js 16 (App Router, Turbopack) + React 19 + TypeScript
- Mantine 9 (core, form, dates, modals, notifications, nprogress)
- TanStack Query 5 + `@lukemorales/query-key-factory` (lihat `app/_libs/query-factory.ts`)
- next-auth 5 (Credentials ke `POST /v1/auth/login` backend)
- zustand untuk usaha dan cabang yang sedang aktif (`app/_stores/workspace.store.ts`)

## Menjalankan

1. Jalankan backend tokoku lebih dulu (default `http://localhost:3000`), termasuk migrasi dan seeder demo.
2. Siapkan env:

   ```bash
   cp .env.example .env
   npx auth secret   # isi AUTH_SECRET
   ```

3. Jalankan:

   ```bash
   npm install
   npm run dev       # http://localhost:3001
   ```

Akun demo dari seeder backend (password `password123`):

| Email | Peran |
| --- | --- |
| admin@tokoku.test | Super Admin (akses penuh ke seluruh sistem) |
| owner@tokoku.test | Pemilik usaha "Tokoku Demo" (minimarket) |
| kasir@tokoku.test | Anggota cabang dengan peran Kasir |

## Cara kerja

- **Usaha & cabang aktif**: dipilih di header (atau di atas sidebar pada layar kecil) dan disimpan di localStorage. Hampir semua halaman memfilter data dengan `businessId` atau `storeId` aktif.
- **Hak akses**: ditentukan backend (CASL). Menu Cabang, Peran & Izin, dan Anggota Cabang hanya tampil untuk pemilik usaha. Aksi yang tidak diizinkan untuk anggota ditolak backend dan muncul sebagai notifikasi.
- **Sesi**: backend tidak menyediakan refresh token, jadi sesi berakhir mengikuti masa berlaku access token (`JWT_EXPIRES_IN`) dan pengguna diarahkan ke halaman login.
- **Nilai uang**: kolom BigInt dari backend dikirim sebagai string, dikonversi lewat `app/_helpers/number.helper.ts`.

## Halaman

| Route | Isi |
| --- | --- |
| `/beranda` | Ringkasan omzet hari ini, booking, stok menipis |
| `/kasir` | POS: pilih produk, keranjang, diskon/pajak, pembayaran tunai (kembalian) atau non-tunai, bayar sebagian |
| `/penjualan` | Riwayat transaksi, detail, cicilan pembayaran, pembatalan (void) |
| `/booking` | Jadwal booking per tanggal, ubah status, tagih ke penjualan |
| `/booking/sumber-daya`, `/booking/penyedia` | Sumber daya booking, penyedia jasa dan jadwal kerjanya |
| `/stok` | Stok cabang, penyesuaian (masuk, keluar, stock opname), riwayat mutasi |
| `/master-data/*` | Produk, kategori, pelanggan |
| `/pengaturan/*` | Usaha, cabang, peran & izin, anggota cabang |
| `/profil` | Data diri dan ganti password |

## Skrip

- `npm run dev` / `npm run build` / `npm start`
- `npm run lint`
- `npm run type-check`
