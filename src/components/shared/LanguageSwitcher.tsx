'use client';

import { useLocale } from 'next-intl';
import { useRouter, usePathname } from '@/i18n/routing';
import { useTransition } from 'react';

export default function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  const handleLanguageChange = (nextLocale: string) => {
    startTransition(() => {
      router.replace(pathname, { locale: nextLocale });
    });
  };

  return (
    <div className="flex items-center gap-1.5 text-xs font-semibold">
      <button
        disabled={isPending || locale === 'id'}
        onClick={() => handleLanguageChange('id')}
        className={`px-2.5 py-1 rounded transition duration-200 ${
          locale === 'id'
            ? 'bg-neutral-800 text-white dark:bg-white dark:text-neutral-900 shadow-sm'
            : 'bg-transparent text-neutral-500 hover:text-neutral-900 dark:hover:text-white cursor-pointer'
        } disabled:cursor-not-allowed`}
      >
        ID
      </button>
      <span className="text-neutral-300 dark:text-neutral-700">|</span>
      <button
        disabled={isPending || locale === 'en'}
        onClick={() => handleLanguageChange('en')}
        className={`px-2.5 py-1 rounded transition duration-200 ${
          locale === 'en'
            ? 'bg-neutral-800 text-white dark:bg-white dark:text-neutral-900 shadow-sm'
            : 'bg-transparent text-neutral-500 hover:text-neutral-900 dark:hover:text-white cursor-pointer'
        } disabled:cursor-not-allowed`}
      >
        EN
      </button>
    </div>
  );
}
