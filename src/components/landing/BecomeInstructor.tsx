import { CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTranslations } from 'next-intl';

export function BecomeInstructor() {
  const t = useTranslations('landing.becomeInstructor');

  const perks = [
    t('perks.0'),
    t('perks.1'),
    t('perks.2'),
    t('perks.3'),
    t('perks.4'),
    t('perks.5'),
    t('perks.6'),
    t('perks.7'),
  ];

  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-8 order-2 lg:order-1">
          <div className="space-y-4">
            <h3 className="text-indigo-950 font-bold text-xl">{t('subtitle')}</h3>
            <h2 className="text-4xl font-bold text-indigo-950 leading-tight">
              {t('titlePart1')} <span className="text-purple-600">{t('titlePart2')}</span>
            </h2>
            <p className="text-gray-500 leading-relaxed">
              {t('description')}
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="text-indigo-950 font-bold text-lg">{t('perksTitle')}</h4>
            <div className="grid sm:grid-cols-2 gap-y-4 gap-x-8">
              {perks.map((perk) => (
                <div key={perk} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-purple-600" />
                  <span className="text-sm text-gray-600">{perk}</span>
                </div>
              ))}
            </div>
          </div>

          <Button className="bg-purple-600 hover:bg-purple-700 text-white rounded-full px-8 py-6 text-lg">
            {t('button')}
          </Button>
        </div>

        <div className="relative order-1 lg:order-2">
           <div className="absolute inset-0 bg-purple-100 rounded-3xl -rotate-6 scale-95 opacity-50" />
           <div className="relative aspect-[4/5] bg-gray-200 rounded-3xl overflow-hidden shadow-2xl flex items-center justify-center text-gray-400">
              [Instructor Image Placeholder]
           </div>
        </div>
      </div>
    </section>
  );
}
