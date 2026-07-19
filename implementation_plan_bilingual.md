# Perencanaan Implementasi Fitur Dua Bahasa (Bilingual)

Dokumen ini berisi langkah-langkah teknis untuk mengimplementasikan fitur dua bahasa (Bahasa Indonesia dan Bahasa Inggris) pada proyek Next.js (App Router) ini, dengan **Bahasa Indonesia (id) sebagai bahasa default**.

## Pilihan Teknologi
Kita akan menggunakan library **`next-intl`** karena ini adalah library standar dan paling direkomendasikan untuk Next.js App Router. Library ini mendukung Server Components dan memiliki performa yang sangat baik.

## Langkah-langkah Implementasi

### 1. Instalasi Dependensi
Menginstal package yang dibutuhkan untuk translasi:
```bash
npm install next-intl
```

### 2. Konfigurasi `next.config.ts`
Memperbarui konfigurasi Next.js untuk menggunakan plugin `next-intl`:
```typescript
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin(
  './src/i18n/request.ts' // Path untuk konfigurasi i18n
);

const nextConfig = {
  // konfigurasi yang sudah ada
};

export default withNextIntl(nextConfig);
```

### 3. Pembuatan File Pesan (Messages)
Membuat direktori `messages/` di root proyek (atau di dalam `src/`) untuk menyimpan kamus terjemahan:
- `messages/id.json` (Bahasa Indonesia - Default)
- `messages/en.json` (Bahasa Inggris)

Contoh struktur `id.json`:
```json
{
  "HomePage": {
    "title": "Selamat Datang di Eduflow",
    "description": "Platform pembelajaran terbaik"
  }
}
```

### 4. Konfigurasi Request i18n
Membuat file `src/i18n/request.ts` untuk menyediakan pesan dan konfigurasi locale ke komponen Next.js:
```typescript
import {getRequestConfig} from 'next-intl/server';
import {routing} from './routing';

export default getRequestConfig(async ({requestLocale}) => {
  let locale = await requestLocale;
  if (!locale || !routing.locales.includes(locale as any)) {
    locale = routing.defaultLocale;
  }
  
  return {
    locale,
    messages: (await import(`../../messages/${locale}.json`)).default
  };
});
```

### 5. Konfigurasi Routing
Membuat file `src/i18n/routing.ts` untuk mendefinisikan locale:
```typescript
import {defineRouting} from 'next-intl/routing';
import {createNavigation} from 'next-intl/navigation';

export const routing = defineRouting({
  locales: ['id', 'en'],
  defaultLocale: 'id'
});

export const {Link, redirect, usePathname, useRouter, getPathname} = createNavigation(routing);
```

### 6. Pembaruan Middleware
Memperbarui `src/middleware.ts` untuk mencegat permintaan (request) dan menyematkan atau mendeteksi locale di URL:
```typescript
import createMiddleware from 'next-intl/middleware';
import {routing} from './i18n/routing';

export default createMiddleware(routing);

export const config = {
  // Hanya jalankan middleware pada rute halaman (bukan API atau static files)
  matcher: ['/', '/(id|en)/:path*']
};
```
*(Catatan: Karena proyek ini sudah memiliki middleware, kita perlu menggabungkan logic middleware next-intl dengan middleware existing seperti next-auth)*.

### 7. Restrukturisasi Direktori App
Memindahkan semua halaman, layout, dan route yang ada di dalam `src/app/` (kecuali `/api`) ke dalam folder dinamis `[locale]`:
- Dari: `src/app/page.tsx`
- Menjadi: `src/app/[locale]/page.tsx`
- Dari: `src/app/layout.tsx`
- Menjadi: `src/app/[locale]/layout.tsx`

### 8. Pengaturan Layout Provider
Memperbarui `src/app/[locale]/layout.tsx` untuk menyediakan context `next-intl` ke aplikasi:
```tsx
import {NextIntlClientProvider} from 'next-intl';
import {getMessages} from 'next-intl/server';
import {routing} from '@/i18n/routing';
import {notFound} from 'next/navigation';

export default async function LocaleLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: Promise<{locale: string}>;
}) {
  const { locale } = await params;
  if (!routing.locales.includes(locale as any)) {
    notFound();
  }

  const messages = await getMessages();

  return (
    <html lang={locale}>
      <body>
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
```

### 9. Pembuatan Komponen Language Switcher
Membuat komponen dropdown/toggle (misalnya `src/components/LanguageSwitcher.tsx`) agar pengguna dapat mengganti bahasa secara manual dari UI.

## Hal-hal yang Memerlukan Perhatian Khusus
1. **Penggabungan Middleware:** Proyek ini sudah memiliki file `middleware.ts`. Kita harus dengan hati-hati menggabungkan middleware `next-intl` dan middleware bawaan (kemungkinan `next-auth` atau route protection).
2. **Path Absolute/Relatif:** Jika ada penggunaan link absolut atau pengalihan (redirect) secara programatik, harus menggunakan fungsi `useRouter` atau `redirect` dari konfigurasi `next-intl` (`src/i18n/routing.ts`).

## Pertanyaan Terbuka / Untuk Keputusan
- Apakah terjemahan hanya difokuskan pada teks-teks antarmuka pengguna (UI) saja, atau juga mencakup data yang diambil dari database (seperti konten kursus)?
- Apakah Anda ingin bahasa disimpan di cookie agar ketika pengguna kembali, bahasanya tetap sama seperti pilihan terakhir? (Default next-intl sudah menggunakan cookie `NEXT_LOCALE`).

---
> [!NOTE]
> Setelah Anda menyetujui perencanaan ini, kita dapat mulai mengimplementasikan fitur ini langkah demi langkah sesuai urutan di atas.
