# [FRONTEND] Step 1: Integrasi Auth (Login & Register) dari Homepage

**Issue:** #2 (Sebagian) | **Priority:** High | **Labels:** `frontend`, `auth`, `feature`

---

## 🎯 Tujuan (Goal)

Menghubungkan alur pendaftaran dan masuk pengguna dari halaman utama (Homepage) ke Dashboard Siswa. Proses ini harus mulus, mendukung bilingual (Inggris & Indonesia), serta memiliki antarmuka yang premium.

---

## 👤 User Stories

> Format: **Sebagai** `[persona]`, **saya ingin** `[aksi]`, **supaya** `[manfaat]`.

| ID | User Story | Priority |
|----|-----------|---------|
| US-01 | Sebagai **pengunjung**, saya ingin mengklik tombol "Masuk" atau "Coba Gratis" di Navbar Homepage, supaya saya bisa diarahkan ke halaman login atau pendaftaran. | 🔴 Must |
| US-02 | Sebagai **pengguna**, saya ingin melihat halaman Login dan Register dalam bahasa pilihan saya (ID/EN), supaya saya bisa mengerti instruksinya dengan baik. | 🔴 Must |
| US-03 | Sebagai **pengguna**, saya ingin memiliki opsi untuk masuk menggunakan Google (OAuth), supaya saya tidak perlu repot membuat dan mengingat password baru. | 🟡 Should |
| US-04 | Sebagai **siswa**, saya ingin langsung diarahkan ke `/dashboard/student` setelah berhasil login, supaya saya bisa langsung mulai belajar. | 🔴 Must |
| US-05 | Sebagai **pengguna**, saya ingin melihat pesan error yang jelas jika saya salah memasukkan email atau password, supaya saya bisa memperbaikinya. | 🔴 Must |

---

## 🛠️ Rencana Implementasi (Proposed Changes)

### 1. Navigasi dari Homepage

- **File:** `src/components/landing/Navbar.tsx`
- **Aksi:** Membungkus tombol statis "Masuk" (`signIn`) dan "Coba Gratis" (`freeTrial`) dengan komponen `<Link>` dari `next/link` yang mengarah ke rute `/auth/login` dan `/auth/register`.

### 2. Terjemahan (Bilingual) untuk Modul Auth

- **File:** `messages/id.json` & `messages/en.json`
- **Aksi:** Menambahkan namespace `"auth"` yang berisi seluruh teks untuk halaman login dan register (judul, placeholder, pesan error, label tombol).
- **Contoh Keys:** `auth.login.title`, `auth.login.emailPlaceholder`, `auth.errors.invalidCredentials`.

### 3. Peningkatan Komponen Form Auth

- **Files:**
  - `src/components/auth/LoginForm.tsx`
  - `src/components/auth/RegisterForm.tsx`
- **Aksi:**
  - Mengganti teks _hardcoded_ menjadi pemanggilan `useTranslations('auth')`.
  - Mengambil parameter URL `callbackUrl` (menggunakan `useSearchParams` dari `next/navigation`) sehingga setelah login berhasil, pengguna dikembalikan ke halaman asal mereka (jika ada), atau secara _default_ diarahkan ke `/dashboard/student`.
  - Menambahkan tombol **"Lanjutkan dengan Google"** (menggunakan `signIn('google')`) dengan ikon yang menarik.
  - Mempercantik antarmuka form agar sesuai dengan tema premium EduFlow (penggunaan shadow yang lembut, border yang halus, dan efek hover).

### 4. Skema Validasi

- **File:** `src/lib/validations/auth.ts`
- **Aksi:** Memastikan skema Zod mendukung terjemahan pesan error secara dinamis dari sisi komponen (menggunakan opsi kustom di resolver jika diperlukan, atau menangani error standar di UI).

---

## ❓ Open Questions / Butuh Keputusan

> [!IMPORTANT]
> **Autentikasi Google (OAuth):** Saat ini `GoogleProvider` sudah ada di `auth.ts`, tetapi membutuhkan `GOOGLE_CLIENT_ID` dan `GOOGLE_CLIENT_SECRET` di environment variables. Untuk tahap pengembangan dan demo ini, apakah kita akan membuat tombol Google OAuth berfungsi murni (jika Anda sudah punya kredensial) atau cukup dibuat sebagai UI mockup yang mensimulasikan login?

> [!WARNING]
> **Daftar Akun Baru (Register):** Auth Credentials saat ini masih menggunakan skenario "dummy" (misal: `student@demo.com`). Saat registrasi, kita belum menyimpan data ke database (Prisma belum terhubung). Apakah tidak apa-apa jika setelah klik "Daftar", sistem langsung melakukan login otomatis menggunakan kredensial dummy tersebut demi keperluan demo UI?

---

## ✅ Rencana Verifikasi (Verification Plan)

### Pengujian Manual (User Acceptance Test)

1. **Navigasi Navbar:** Klik "Masuk" di Homepage (bahasa Indonesia/Inggris). URL harus mengarah ke `/[locale]/auth/login` dan bahasa harus tetap konsisten.
2. **Uji Validasi Form:** Kosongkan form login lalu tekan "Masuk". Harus muncul pesan error "Email tidak valid" dan "Password minimal 8 karakter" sesuai bahasa yang dipilih.
3. **Uji Login Dummy:** Masukkan email `student@demo.com` dan password `password123`. Form harus dalam state loading sesaat, lalu otomatis mengarahkan _(redirect)_ pengguna ke `/dashboard/student`.
4. **Uji Opsi Google:** Pastikan tombol Google OAuth muncul dengan desain yang elegan di halaman login dan pendaftaran.
