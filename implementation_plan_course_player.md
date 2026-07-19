# [FRONTEND] Step 3: Course Player & Student Progress
**Issue:** #5 | **Priority:** Medium | **Labels:** `frontend`, `feature`, `student-experience`

---

## 🎯 Tujuan (Goal)

Membangun _core learning experience_ bagi student: dari menemukan lesson, menontonnya, hingga mendapatkan tracking progress yang akurat. Tanpa fitur ini, platform tidak memiliki nilai inti sebagai LMS.

---

## 👤 User Stories

> Format: **Sebagai** `[persona]`, **saya ingin** `[aksi]`, **supaya** `[manfaat]`.

### Epic 1: Akses & Enrollment
| ID | User Story | Priority |
|----|-----------|---------|
| US-01 | Sebagai **student terdaftar**, saya ingin mengklik tombol "Mulai Belajar" di halaman detail kursus, supaya saya masuk ke halaman player dengan lesson pertama yang sudah terpilih. | 🔴 Must |
| US-02 | Sebagai **student**, saya ingin sistem memverifikasi bahwa saya sudah _enrolled_ sebelum bisa melihat konten video, supaya konten berbayar aman dari akses tak sah. | 🔴 Must |
| US-03 | Sebagai **student yang belum enrolled**, saya ingin diarahkan ke halaman pembelian saat mencoba mengakses konten berbayar, supaya saya tahu langkah selanjutnya yang harus dilakukan. | 🟡 Should |

### Epic 2: Video Player
| ID | User Story | Priority |
|----|-----------|---------|
| US-04 | Sebagai **student**, saya ingin menonton video lesson dengan kontrol standar (play/pause, volume, fullscreen, kecepatan putar), supaya pengalaman menonton terasa nyaman. | 🔴 Must |
| US-05 | Sebagai **student**, saya ingin video saya langsung dilanjutkan dari posisi terakhir saya berhenti (_resume playback_), supaya saya tidak perlu mencari-cari posisi manual setiap kali kembali belajar. | 🔴 Must |
| US-06 | Sebagai **student**, saya ingin melihat progress bar di dalam video yang menampilkan bagian yang sudah ditonton, supaya saya tahu seberapa jauh saya sudah maju. | 🟡 Should |
| US-07 | Sebagai **student**, saya ingin video otomatis melanjutkan ke lesson berikutnya setelah selesai, dengan dialog konfirmasi, supaya saya bisa belajar secara berkesinambungan tanpa interupsi. | 🟡 Should |

### Epic 3: Navigasi Kurikulum
| ID | User Story | Priority |
|----|-----------|---------|
| US-08 | Sebagai **student**, saya ingin melihat daftar modul dan lesson di sidebar sebelah player, supaya saya bisa dengan cepat berpindah ke lesson manapun yang saya inginkan. | 🔴 Must |
| US-09 | Sebagai **student**, saya ingin melihat ikon centang (✅) di setiap lesson yang sudah saya selesaikan, supaya saya bisa melacak progress saya secara visual. | 🔴 Must |
| US-10 | Sebagai **student di mobile**, saya ingin sidebar kurikulum bisa saya collapse/expand, supaya video mendapat lebih banyak ruang layar. | 🟢 Could |

### Epic 4: Tracking Progress
| ID | User Story | Priority |
|----|-----------|---------|
| US-11 | Sebagai **student**, saya ingin lesson otomatis ditandai "Selesai" saat saya menonton ≥ 80% durasi video, supaya progress saya tercatat tanpa saya perlu menekan tombol apapun. | 🔴 Must |
| US-12 | Sebagai **student**, saya ingin melihat persentase penyelesaian kursus saya di dashboard, supaya saya termotivasi untuk terus belajar. | 🔴 Must |
| US-13 | Sebagai **student**, saya ingin progress belajar saya tersinkronisasi di semua perangkat, supaya saya bisa melanjutkan dari laptop meskipun sebelumnya belajar di HP. | 🟡 Should |

---

## 🗂️ Sprint Breakdown

### Sprint 1 — Fondasi Player (1 Minggu)
> **Goal:** Player dan navigasi dasar berfungsi dengan data dummy.

**Tasks:**
- [ ] Buat route `src/app/[locale]/courses/[slug]/learn/page.tsx`
- [ ] Buat layout dua kolom: sidebar (30%) + area player (70%)
- [ ] Integrasikan Bunny Stream Player (via `<iframe>` atau SDK) atau fallback HTML5 `<video>`
- [ ] Buat komponen `CurriculumSidebar.tsx` — accordion per modul, list lesson per modul
- [ ] Buat komponen `LessonViewer.tsx` — wrapper untuk player + judul lesson + deskripsi
- [ ] Tambahkan data modul/lesson ke `dummyData.ts` (extend interface `Course`)
- [ ] Proteksi route `/learn` di `middleware.ts` — hanya user `isAuthenticated` yang bisa akses
- [ ] Mobile: sidebar collapse dengan toggle button

**Acceptance Criteria Sprint 1:**
- [ ] Student yang sudah login bisa membuka halaman `/courses/react-fundamentals/learn`
- [ ] Video dari sumber dummy berhasil diputar
- [ ] Sidebar menampilkan daftar modul dengan lesson-lesson di dalamnya
- [ ] Klik nama lesson di sidebar → player berganti video
- [ ] Student yang belum login diarahkan ke `/auth/login?callbackUrl=...`

---

### Sprint 2 — Progress Tracking Core (1 Minggu)
> **Goal:** Progress tersimpan dan tercermin di UI secara real-time.

**Tasks:**
- [ ] Buat tRPC router `src/server/trpc/player.ts`:
  - `player.markComplete` — mutation untuk tandai lesson selesai
  - `player.saveProgress` — mutation simpan `last_watched_second` (throttled 5 detik)
  - `player.getEnrollment` — query cek status enrollment + progress per lesson
- [ ] Tambahkan `playerRouter` ke `appRouter` di `root.ts`
- [ ] Implementasi event listener di VideoPlayer component:
  - `timeupdate` → throttle → panggil `saveProgress`
  - Saat durasi ≥ 80% → panggil `markComplete` (hanya sekali per lesson)
- [ ] Update `CurriculumSidebar` agar menampilkan status per lesson (`idle` | `in_progress` | `completed`)
- [ ] Buat komponen `CourseProgressBar.tsx` di dashboard student
- [ ] Access control: query `getEnrollment`, jika belum enrolled → redirect ke halaman detail kursus

**Acceptance Criteria Sprint 2:**
- [ ] Setelah 80% video diputar, lesson otomatis bertanda ✅ di sidebar tanpa refresh halaman
- [ ] Refresh halaman → player otomatis mulai dari `last_watched_second` yang tersimpan
- [ ] Di `dashboard/student`, persentase progress kursus tampil secara akurat
- [ ] Mencoba akses `/learn` dari kursus berbayar yang belum dibeli → redirect ke halaman detail kursus

---

### Sprint 3 — Auto-next & Polish (3–5 Hari)
> **Goal:** UX terasa mulus dan production-ready.

**Tasks:**
- [ ] Implementasi auto-play next lesson:
  - Saat video selesai, tampilkan overlay countdown 5 detik "Lesson berikutnya: [Judul]"
  - Tombol "Tonton Sekarang" dan "Batalkan"
- [ ] Navigasi keyboard: tombol `←` / `→` untuk prev/next lesson
- [ ] Skeleton loading state untuk player dan sidebar saat data fetching
- [ ] Error state: jika video gagal dimuat, tampilkan pesan dan tombol retry
- [ ] Tambahkan `generateMetadata` ke halaman `/learn` untuk SEO dasar
- [ ] Toast notification saat lesson selesai ("🎉 Lesson selesai!")
- [ ] Responsive: uji di viewport 375px, 768px, 1440px
- [ ] Semua teks UI menggunakan `useTranslations` (bilingual ID & EN)

**Acceptance Criteria Sprint 3:**
- [ ] Setelah video selesai, muncul overlay countdown 5 detik lalu pindah otomatis
- [ ] Jika video gagal load, ada UI error yang informatif (bukan layar kosong)
- [ ] Tampilan rapi di mobile (sidebar collapse by default di layar < 768px)

---

## 🏗️ Arsitektur Komponen

```
src/
├── app/[locale]/courses/[slug]/
│   ├── page.tsx                    # (existing) Detail kursus + tombol "Mulai Belajar"
│   └── learn/
│       └── page.tsx                # [NEW] Halaman Course Player
│
├── components/
│   └── player/                     # [NEW] Folder komponen player
│       ├── CoursePlayer.tsx         # Root: layout 2-kolom sidebar + player
│       ├── VideoPlayer.tsx          # Wrapper iframe/video + event listeners
│       ├── CurriculumSidebar.tsx    # Accordion modul + list lesson + status ikon
│       ├── LessonViewer.tsx         # Area kanan: player + judul + prev/next nav
│       ├── NextLessonOverlay.tsx    # Countdown overlay saat video selesai
│       └── CourseProgressBar.tsx    # Progress bar untuk halaman dashboard
│
└── server/trpc/
    ├── root.ts                      # (modify) Daftarkan playerRouter
    └── player.ts                    # [NEW] Router: enrollment, progress, markComplete
```

---

## 🔗 Data Shape (Dummy Data Extension)

Extend `src/lib/dummyData.ts` dengan struktur modul dan lesson:

```typescript
export interface Lesson {
  id: string;
  title: string;
  type: 'video' | 'text' | 'quiz';
  duration: number;        // dalam detik
  videoUrl?: string;       // URL Bunny Stream atau fallback HTML5
  isFree: boolean;         // bisa ditonton tanpa enrollment?
}

export interface Module {
  id: string;
  title: string;
  lessons: Lesson[];
}

// Progress per lesson (akan dipindah ke DB saat Prisma terhubung)
export interface LessonProgress {
  lessonId: string;
  lastWatchedSecond: number;
  isCompleted: boolean;
}
```

---

## ✅ User Acceptance Test (UAT)

Pengujian dilakukan manual oleh QA atau PO sebelum merge ke branch `main`.

| UAT ID | Skenario | Langkah | Expected Result |
|--------|---------|---------|----------------|
| UAT-01 | Happy path masuk player | Login → buka kursus gratis → klik "Mulai Belajar" | Masuk halaman player, video lesson pertama aktif |
| UAT-02 | Resume Playback | Tonton 30 detik → tutup tab → buka kembali | Video mulai dari detik ke-30 |
| UAT-03 | Auto-complete lesson | Tonton video hingga 80% durasi | Lesson bertanda ✅ di sidebar secara otomatis |
| UAT-04 | Auto-next lesson | Tonton video hingga selesai (100%) | Overlay countdown 5 detik → pindah ke lesson berikutnya |
| UAT-05 | Navigasi sidebar | Klik nama lesson lain di sidebar | Video berganti, judul terupdate, URL berubah |
| UAT-06 | Progress di dashboard | Selesaikan 2 dari 5 lesson | Dashboard menampilkan "40% selesai" |
| UAT-07 | Akses tanpa login | Akses URL `/courses/nextjs-advanced/learn` tanpa login | Redirect ke `/auth/login?callbackUrl=...` |
| UAT-08 | Akses tanpa enrollment | Login tapi belum beli kursus berbayar → akses `/learn` | Redirect ke halaman detail kursus |
| UAT-09 | Mobile sidebar | Buka di viewport 375px | Sidebar tersembunyi, ada tombol toggle untuk membukanya |
| UAT-10 | Error video | Lesson dengan URL video invalid/broken | Tampil pesan error dengan tombol "Coba lagi" |

---

## ⚠️ Dependensi & Risiko

| Item | Status | Keterangan |
|------|--------|-----------|
| **Bunny Stream API** | ❌ Belum ada | Sprint 1 gunakan fallback `<video>` HTML5 atau iframe statis |
| **Database (Prisma)** | ❌ Belum ada | `player.ts` tRPC menggunakan in-memory store sementara |
| **Payments (Issue #6)** | ❌ Belum ada | Flag `isEnrolled` hardcoded di dummy data sampai Issue #6 selesai |
| **Zustand** | ✅ Terinstal | Digunakan untuk UI state: lesson aktif, sidebar collapse, autoplay pref |

---

## 📊 Definition of Done

Sebuah story dianggap **Done** jika seluruh kriteria berikut terpenuhi:

- [ ] Kode sudah di-review (self-review jika solo dev)
- [ ] Semua UAT yang relevan untuk story tersebut lulus ✅
- [ ] TypeScript clean — `tsc --noEmit` tanpa error
- [ ] Komponen responsif di 375px (mobile) dan 1280px+ (desktop)
- [ ] Tidak ada console error baru di browser
- [ ] Semua teks UI menggunakan `useTranslations` (bilingual ID & EN)
- [ ] Tidak ada teks hardcoded bahasa Inggris yang terlewat
