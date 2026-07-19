import { Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { useTranslations } from 'next-intl';

export function Testimonials() {
  const t = useTranslations('landing.testimonials');

  const testimonials = [
    {
      name: 'Alexa Rodriguez',
      role: t('student'),
      text: 'Enrolling in courses at this elearning platform was a game-changer for me. Absolutely transformative experience!',
      rating: 5,
    },
    {
      name: 'Emily Chen',
      role: t('student'),
      text: 'Exceptional courses! The practical insights and flexible learning structure have been instrumental in my professional growth.',
      rating: 5,
    },
    {
      name: 'James Johnson',
      role: t('student'),
      text: 'Highly recommend! The personalized feedback and real-world application in the courses have elevated my understanding.',
      rating: 5,
    },
  ];

  return (
    <section className="py-20 bg-purple-50/50">
      <div className="max-w-7xl mx-auto px-6 space-y-12">
        <div className="text-center space-y-4">
          <h2 className="text-4xl font-bold text-indigo-950">{t('title')}</h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            {t('description')}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((tItem) => (
            <div key={tItem.name} className="bg-white p-8 rounded-3xl shadow-sm space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gray-200" />
                <div>
                  <h4 className="font-bold text-indigo-950">{tItem.name}</h4>
                  <div className="flex">
                    {[...Array(tItem.rating)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-gray-500 text-sm leading-relaxed italic">
                "{tItem.text}"
              </p>
            </div>
          ))}
        </div>

        <div className="flex justify-center items-center gap-4">
          <button className="w-10 h-10 rounded-full border border-purple-200 flex items-center justify-center text-purple-600 hover:bg-purple-600 hover:text-white transition-all">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div className="flex gap-2">
            <div className="w-2 h-2 rounded-full bg-purple-600" />
            <div className="w-2 h-2 rounded-full bg-purple-200" />
            <div className="w-2 h-2 rounded-full bg-purple-200" />
          </div>
          <button className="w-10 h-10 rounded-full border border-purple-200 flex items-center justify-center text-purple-600 hover:bg-purple-600 hover:text-white transition-all">
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
