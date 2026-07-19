import { Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTranslations } from 'next-intl';

export function SearchCourses() {
  const t = useTranslations('landing.searchCourses');
  return (
    <section className="py-20 bg-white">
      <div className="max-w-3xl mx-auto px-6 text-center space-y-8">
        <h2 className="text-3xl font-bold text-indigo-950">{t('title')}</h2>
        <div className="relative group">
          <div className="absolute inset-y-0 left-6 flex items-center pointer-events-none text-gray-400">
            <Search className="w-5 h-5 group-focus-within:text-purple-600 transition-colors" />
          </div>
          <input
            type="text"
            placeholder={t('placeholder')}
            className="w-full bg-white border border-gray-200 rounded-full py-5 pl-14 pr-32 focus:outline-none focus:ring-2 focus:ring-purple-200 focus:border-purple-600 shadow-sm transition-all"
          />
          <Button className="absolute right-2 inset-y-2 bg-purple-600 hover:bg-purple-700 text-white rounded-full px-8">
            {t('button')}
          </Button>
        </div>
      </div>
    </section>
  );
}
