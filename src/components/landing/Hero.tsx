'use client';

import { Button } from '@/components/ui/button';
import { Play } from 'lucide-react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';

export function Hero() {
  const t = useTranslations('landing.hero');

  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-1/2 h-full bg-purple-50/50 -z-10 rounded-br-[100px]" />

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <h1 className="text-5xl lg:text-6xl font-extrabold text-indigo-950 leading-[1.1]">
            {t('title').split('\n').map((line, i) => (
              <span key={i}>
                {line}
                <br />
              </span>
            ))}
          </h1>
          <p className="text-gray-500 text-lg max-w-md leading-relaxed">
            {t('description')}
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Button className="bg-purple-600 hover:bg-purple-700 text-white rounded-full px-8 py-6 text-lg">
              {t('enrollNow')}
            </Button>
            <button className="flex items-center gap-3 text-indigo-950 font-semibold hover:text-purple-600 transition-colors group">
              <div className="w-12 h-12 rounded-full border-2 border-purple-200 flex items-center justify-center group-hover:bg-purple-50 transition-colors">
                <Play className="w-5 h-5 fill-purple-600 text-purple-600" />
              </div>
              {t('whatIsEduflow')}
            </button>
          </div>
        </div>

        <div className="relative">
          {/* Main image container */}
          <div className="relative w-full aspect-square max-w-xl mx-auto">
             <div className="absolute inset-0 bg-gradient-to-tr from-purple-200 to-purple-400 rounded-full overflow-hidden shadow-2xl">
                {/* Image placeholder - student with purple hoodie */}
                <div className="w-full h-full bg-gray-200 flex items-center justify-center text-gray-400">
                   [Student Image Placeholder]
                </div>
             </div>

             {/* Floating cards */}
             <div className="absolute top-10 -left-6 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-3 animate-bounce">
                <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center text-purple-600">
                   📚
                </div>
                <div>
                   <p className="font-bold text-indigo-950 text-sm">{t('statsTitle')}</p>
                   <p className="text-xs text-gray-500">{t('statsSubtext')}</p>
                </div>
             </div>

             <div className="absolute bottom-10 right-0 bg-white p-4 rounded-2xl shadow-xl space-y-2">
                <p className="font-bold text-indigo-950 text-sm">{t('studentsTitle')}</p>
                <div className="flex -space-x-3">
                   {[1,2,3,4].map(i => (
                      <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-gray-300" />
                   ))}
                   <div className="w-8 h-8 rounded-full border-2 border-white bg-purple-600 flex items-center justify-center text-[10px] text-white font-bold">
                      +
                   </div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
}

