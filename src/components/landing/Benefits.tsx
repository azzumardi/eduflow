import { GraduationCap, BookOpen, Users, Video } from 'lucide-react';
import { useTranslations } from 'next-intl';

export function Benefits() {
  const t = useTranslations('landing.benefits');

  const benefits = [
    {
      title: t('items.onlineDegrees.title'),
      description: t('items.onlineDegrees.description'),
      icon: GraduationCap,
    },
    {
      title: t('items.shortCourses.title'),
      description: t('items.shortCourses.description'),
      icon: BookOpen,
    },
    {
      title: t('items.training.title'),
      description: t('items.training.description'),
      icon: Users,
    },
    {
      title: t('items.videoCourses.title'),
      description: t('items.videoCourses.description'),
      icon: Video,
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        <div className="relative aspect-square max-w-lg">
           <div className="absolute inset-0 bg-purple-100 rounded-[40px] rotate-3" />
           <div className="absolute inset-0 bg-gray-200 rounded-[40px] flex items-center justify-center text-gray-400 -rotate-3 overflow-hidden shadow-lg">
              [Image Placeholder - Benefits Illustration]
           </div>
        </div>

        <div className="space-y-12">
          <h2 className="text-4xl font-bold text-indigo-950 leading-tight" dangerouslySetInnerHTML={{ __html: t('title') }} />
          <div className="space-y-8">
            {benefits.map((benefit) => (
              <div key={benefit.title} className="flex gap-6">
                <div className="flex-shrink-0 w-14 h-14 bg-purple-50 rounded-full flex items-center justify-center text-purple-600">
                  <benefit.icon className="w-7 h-7" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-indigo-950">{benefit.title}</h3>
                  <p className="text-gray-500 leading-relaxed text-sm">
                    {benefit.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
