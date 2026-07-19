# Student Course Player & Learning Tracking

Implement Step 3 issue #5: core student course experience untuk nonton materi, simpan progress, resume playback, dan update progress dashboard.

## User Review Required

> [!IMPORTANT]
> Perlu konfirmasi scope data source course player. Repo sekarang pakai dummy data + struktur app belum punya model enrollment / lesson progress nyata. Implementasi akan pakai data lokal/mock state dulu, kecuali user minta wiring ke backend tRPC existing.

> [!WARNING]
> Issue minta pengecekan enrollment sebelum stream URL dikembalikan. Kalau backend tRPC endpoint belum ada, perlu tambah mock guard di frontend atau sambungkan ke layer server yang sesuai repo.

## Open Questions

> [!IMPORTANT]
>
> 1. Course player mau ditempatkan di route baru atau extend route course detail yang ada?
> 2. Tracking progress mau disimpan cuma client-side dulu, atau sudah ada tRPC mutation + schema backend untuk last watched second / completion?
> 3. Layout sidebar kurikulum mau resizable beneran atau accordion fallback cukup?

## Proposed Changes

### Player & Tracking UI

#### [NEW] [course player page](file:///Users/ardi/Developments/GITHUB/eduflow/src/app/courses/%5Bslug%5D/player/page.tsx)

- Build student lesson player page.
- Show video wrapper, lesson list, resume badge, progress indicator, and auto-next lesson affordance.
- Add metadata title/description.
- Use semantic sections and accessible controls.

#### [NEW] [course player client component](file:///Users/ardi/Developments/GITHUB/eduflow/src/components/studio/course-player.tsx)

- Handle playback state, active lesson, completion threshold, and throttled watched-second persistence.
- Auto-advance to next lesson on ended event.
- Resume from saved last watched second.
- Guard access when enrollment absent.

### Student Dashboard

#### [MODIFY] [page.tsx](file:///Users/ardi/Developments/GITHUB/eduflow/src/app/dashboard/student/page.tsx)

- Replace placeholder with progress cards and course completion summary.
- Show percent complete from lesson state.
- Add continue-learning CTA to player route.

### Shared Data & Utilities

#### [MODIFY] [dummyData.ts](file:///Users/ardi/Developments/GITHUB/eduflow/src/lib/dummyData.ts)

- Extend course mock with lesson outline and player metadata.
- Add sample enrollment/progress fields for UI demo.

#### [NEW] [course progress store](file:///Users/ardi/Developments/GITHUB/eduflow/src/stores/course-progress.ts)

- Keep lightweight client state for watched seconds, completed lessons, and current lesson index.
- Enable preview without backend dependency.

### Styling & Layout

#### [MODIFY] [globals.css](file:///Users/ardi/Developments/GITHUB/eduflow/src/app/globals.css)

- Add premium player styling tokens, glass panels, scrollable curriculum rail, and progress accents.

## Verification Plan

### Automated Tests

- `npm run lint`
- `npm run build`

### Manual Verification

- Open student dashboard, confirm progress cards render.
- Open course player, verify resume position, completion mark at 90%, and next-lesson auto advance.
- Verify locked state for non-enrolled access.
- Confirm responsive layout on narrow viewport.
