'use client';

import { useRouter, useSearchParams } from 'next/navigation';

const categories = ['Web Development', 'Design', 'Data'];
const levels = ['Beginner', 'Intermediate', 'Advanced'];
const prices = [
  { label: 'Semua', value: '' },
  { label: 'Gratis', value: 'free' },
  { label: 'Berbayar', value: 'paid' },
];

export function FilterSidebar() {
  const router = useRouter();
  const params = useSearchParams();

  const setParam = (key: string, value: string) => {
    const search = new URLSearchParams(params?.toString() ?? '');
    if (value) search.set(key, value);
    else search.delete(key);
    router.push(`/courses?${search.toString()}`);
  };

  return (
    <aside className="w-full md:w-72 space-y-6">
      <div>
        <h3 className="font-semibold mb-2">Kategori</h3>
        <div className="space-y-2">
          {categories.map((c) => (
            <button key={c} onClick={() => setParam('cat', c)} className="block text-left w-full text-sm text-muted-foreground hover:text-foreground">
              {c}
            </button>
          ))}
        </div>
      </div>
      <div>
        <h3 className="font-semibold mb-2">Level</h3>
        <div className="space-y-2">
          {levels.map((l) => (
            <button key={l} onClick={() => setParam('level', l)} className="block text-left w-full text-sm text-muted-foreground hover:text-foreground">
              {l}
            </button>
          ))}
        </div>
      </div>
      <div>
        <h3 className="font-semibold mb-2">Harga</h3>
        <div className="space-y-2">
          {prices.map((p) => (
            <button key={p.value || 'all'} onClick={() => setParam('price', p.value)} className="block text-left w-full text-sm text-muted-foreground hover:text-foreground">
              {p.label}
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
}
