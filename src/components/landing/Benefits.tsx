import { GraduationCap, BookOpen, Users, Video } from 'lucide-react';

export function Benefits() {
  const benefits = [
    {
      title: 'Online Degrees',
      description: 'Earn accredited degrees from the comfort of your home, opening doors to a world of possibilities.',
      icon: GraduationCap,
    },
    {
      title: 'Short Courses',
      description: 'Enhance your skills with our concise and focused short courses, designed for quick and effective learning.',
      icon: BookOpen,
    },
    {
      title: 'Training From Experts',
      description: 'Immerse yourself in knowledge with industry experts guiding you through hands-on experience.',
      icon: Users,
    },
    {
      title: '1.5k+ Video Courses',
      description: 'Dive into a vast library of over 1.5k video courses covering many subjects, offering a visual learning experience.',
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
          <h2 className="text-4xl font-bold text-indigo-950 leading-tight">
            Benefits From Our Online <br /> Learning
          </h2>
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
