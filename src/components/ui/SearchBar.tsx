'use client';

import { useRouter, useSearchParams } from 'next/navigation';

export function SearchBar() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const q = searchParams?.get('q') ?? '';

  return (
    <form
      className="flex gap-2"
      onSubmit={(e) => {
        e.preventDefault();
        const form = e.currentTarget;
        const value = (form.elements.namedItem('q') as HTMLInputElement).value;
        const params = new URLSearchParams(searchParams?.toString() ?? '');
        if (value) params.set('q', value);
        else params.delete('q');
        router.push(`/courses?${params.toString()}`);
      }}
    >
      <input
        name="q"
        defaultValue={q}
        placeholder="Cari kursus..."
        className="flex-1 px-4 py-2 border rounded-md"
      />
      <button className="px-4 py-2 bg-primary text-white rounded-md">Cari</button>
    </form>
  );
}
