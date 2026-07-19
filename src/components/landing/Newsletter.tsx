import { Button } from '@/components/ui/button';
import { useTranslations } from 'next-intl';

export function Newsletter() {
  const t = useTranslations('landing.newsletter');

  return (
    <section className="px-6 py-20 bg-white">
      <div className="max-w-6xl mx-auto bg-gradient-to-r from-purple-600 to-purple-400 rounded-[40px] p-12 lg:p-20 text-center space-y-8 relative overflow-hidden">
        {/* Abstract circles */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full -ml-32 -mb-32" />

        <div className="relative z-10 space-y-4">
          <h2 className="text-4xl font-bold text-white">{t('title')}</h2>
          <p className="text-purple-50 max-w-lg mx-auto leading-relaxed">
            {t('description')}
          </p>
        </div>

        <div className="max-w-md mx-auto relative z-10">
          <div className="flex p-2 bg-white rounded-full shadow-lg">
            <input
              type="email"
              placeholder={t('placeholder')}
              className="flex-1 bg-transparent px-6 py-3 focus:outline-none text-gray-900"
            />
            <Button className="bg-purple-600 hover:bg-purple-700 text-white rounded-full px-8 py-6">
              {t('button')}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
