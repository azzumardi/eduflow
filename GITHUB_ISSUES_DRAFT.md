# GitHub Issues Draft - EduFlow Frontend

## Issue 1: Project Foundation (Step 0)
**Title:** [FRONTEND] Step 0: Project Foundation & Tech Stack Setup
**Labels:** frontend, priority: high, enhancement

### Description
Setup pondasi dasar aplikasi menggunakan tech stack yang telah ditentukan. Goal: Memastikan environment siap untuk pengembangan fitur.

### Technical Details
- **Framework:** Next.js 14+ (App Router).
- **Styling:** Tailwind CSS + `shadcn/ui` (Radix UI).
- **Folder Structure:**
  - `src/app`: Routes & Pages.
  - `src/components/ui`: Shadcn components.
  - `src/components/shared`: Reusable business components.
  - `src/server/trpc`: tRPC router & procedures.
  - `src/lib`: Utilities (utils, validasi zod, formatting).
  - `src/hooks`: Custom React hooks.
- **State Management:** `tanstack/react-query` (via tRPC) + `zustand` untuk UI state ringan.
- **Linting:** Standard ESLint + Prettier dengan `prettier-plugin-tailwindcss`.

### Acceptance Criteria
- `npm run dev` berjalan tanpa error.
- Konfigurasi `src/lib/utils.ts` untuk `cn()` utility selesai.
- Deployment awal ke Vercel (Production/Preview) berhasil.

---

## Issue 2: Auth & Tenant-Aware Routing (Step 1)
**Title:** [FRONTEND] Step 1: Auth, Role-Based Access & Tenant Detection
**Labels:** frontend, priority: high, feature

### Description
Implementasi sistem login, pendaftaran, dan deteksi tenant/workspace dari URL.

### Technical Details
- **Auth Provider:** `next-auth` (Auth.js) v4/v5.
- **Authentication:** Credentials Provider (Email/Password) & Google OAuth.
- **Tenant Detection Logic:**
  - Gunakan `middleware.ts` untuk memparsing `host` header.
  - Extract `tenant_slug` dari subdomain (`tenant.eduflow.id`) atau path prefix.
  - Inject `tenant_id` ke dalam custom header atau tRPC context.
- **Route Protection:**
  - Role: `STUDENT`, `INSTRUCTOR`, `ADMIN`, `SUPER_ADMIN`.
  - Redirect logic di middleware atau Higher-Order Components (HOC) untuk proteksi halaman `/studio` atau `/admin`.
- **Validation:** Zod schemas untuk `loginSchema` dan `registerSchema`.

### Acceptance Criteria
- User bisa login dan diarahkan ke dashboard sesuai role.
- Tenant context tersedia secara global di sisi server (tRPC).

---

## Issue 3: Public Landing Page & Catalog (Step 2)
**Title:** [FRONTEND] Step 2: Public Landing Page & Course Catalog
**Labels:** frontend, priority: medium, feature

### Description
Membangun wajah publik EduFlow agar calon student bisa melihat katalog kursus.

### Technical Details
- **Rendering:** Gunakan **ISR (Incremental Static Regeneration)** untuk halaman `/courses` dan `/courses/[slug]` guna optimasi SEO dan kecepatan loading.
- **Components:**
  - `CourseCard`: Menampilkan thumbnail, title, instructor name, rating, dan price.
  - `FilterSidebar`: Client-side filtering menggunakan URL search params agar state filter tetap terjaga saat page refresh.
- **Data Fetching:** tRPC `publicProcedure` yang terfilter otomatis berdasarkan `tenant_id` aktif.
- **SEO:** Metadata API Next.js untuk dinamis Open Graph images dan meta description per kursus.

### Acceptance Criteria
- Lighthouse Score untuk Performance & SEO > 90.
- Search & Filter bekerja secara reaktif melalui URL params.

---

## Issue 4: Course Builder for Instructors (Step 4)
**Title:** [FRONTEND] Step 4: Instructor Studio - Course Builder & Video Upload
**Labels:** frontend, priority: medium, feature

### Description
Memungkinkan instruktur untuk membuat dan mengelola konten kursus secara interaktif.

### Technical Details
- **State Management:** `zustand` untuk handle local drag-and-drop state sebelum disave ke DB.
- **Drag-and-drop:** `@dnd-kit/core` dan `@dnd-kit/sortable` untuk reordering module & lesson.
- **Video Integration:**
  - **Bunny Stream API:** Direct upload dari browser menggunakan *Presigned URL* atau *API Key* (Secure via Server Side).
  - Webhook listener untuk update status "Processing" -> "Ready" pada video.
- **Editor:** `Tiptap` editor untuk konten teks lesson dengan support markdown/HTML.
- **Optimistic Updates:** Gunakan React Query `onMutate` agar UI terasa instan saat student/instructor mengubah data.

### Acceptance Criteria
- Proses upload video menunjukkan progress bar yang akurat.
- Reordering modul berhasil tersimpan ke database.

---

## Issue 5: Course Player & Student Progress (Step 3)
**Title:** [FRONTEND] Step 3: Student Course Player & Learning Tracking
**Labels:** frontend, priority: medium, feature

### Description
Implementasi core experience bagi student untuk menonton materi.

### Technical Details
- **Player:** Custom wrapper untuk Bunny Stream Player atau `video.js`.
- **Tracking Logic:**
  - Event listener pada video player (misal: saat durasi mencapai 90%, panggil tRPC `markAsComplete`).
  - Simpan `last_watched_second` secara berkala (throttled) ke database untuk fitur "Resume Playback".
- **Layout:** Resizable sidebar (optional) atau accordion untuk navigasi kurikulum di samping video.
- **Access Control:** Pastikan tRPC query untuk konten video melakukan pengecekan `enrollment` sebelum mengembalikan stream URL.

### Acceptance Criteria
- Video otomatis lanjut ke lesson berikutnya saat selesai.
- Progress bar di dashboard student mencerminkan persentase lesson yang sudah "Complete".

---

## Issue 6: Payments & Enrollment (Step 5)
**Title:** [FRONTEND] Step 5: Checkout Flow, Payments & Enrollment
**Labels:** frontend, priority: medium, feature

### Description
Sistem monetisasi agar student bisa membeli akses kursus.

### Technical Details
- **Gateway:** Integrasi **Midtrans Snap SDK** (untuk Indonesia) atau **Xendit**.
- **Workflow:**
  1. Frontend panggil tRPC `createTransaction`.
  2. Server return `snap_token`.
  3. Frontend buka popup Midtrans.
  4. Webhook handle update status payment di background.
- **Security:** Validasi harga di sisi server (jangan kirim harga dari frontend).
- **Feedback:** Halaman `/payment/success` dan `/payment/pending` dengan polling status transaksi.

### Acceptance Criteria
- Berhasil melakukan simulasi transaksi hingga kursus ter-unlock di dashboard student.
- Generate invoice otomatis (format PDF via `react-pdf` atau library sejenis).

---

## Issue 7: Admin & Organization Settings
**Title:** [FRONTEND] Phase 4: Admin Dashboard & White-labeling Settings
**Labels:** frontend, priority: low, feature

### Description
Dashboard untuk pengelola tenant untuk mengatur branding dan user.

### Technical Details
- **Branding Engine:** Simpan konfigurasi warna (primary, secondary) di database, lalu apply menggunakan CSS Variables di root layout (`--primary: ${tenant.color}`).
- **Data Visualization:** `recharts` untuk menampilkan statistik revenue, active students, dan completion rate.
- **DataTable:** Gunakan `@tanstack/react-table` untuk manajemen user yang powerful (sorting, filtering, pagination).
- **Audit Logs:** Halaman read-only untuk melihat aktivitas krusial di dalam organisasi.

### Acceptance Criteria
- Perubahan logo dan warna di admin langsung tercermin di halaman publik tenant tersebut.
- Admin bisa melakukan approval/rejection pada kursus yang diajukan instruktur.
