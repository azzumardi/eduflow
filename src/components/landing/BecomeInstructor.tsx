import { CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function BecomeInstructor() {
  const perks = [
    'Global Impact',
    'Flexible Schedule',
    'Innovative Teaching Tools',
    'Recognition And Reputation',
    'Creative Freedom',
    'Monetize Your Expertise',
    'Professional Development',
    'Networking Opportunities',
  ];

  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-8 order-2 lg:order-1">
          <div className="space-y-4">
            <h3 className="text-indigo-950 font-bold text-xl">If You Are A Certified Teacher</h3>
            <h2 className="text-4xl font-bold text-indigo-950 leading-tight">
              Then <span className="text-purple-600">Become An Instructor</span>
            </h2>
            <p className="text-gray-500 leading-relaxed">
              Unlock the opportunity to inspire and educate by joining our team of instructors.
              If you're a certified teacher, elevate your impact and share your expertise with learners worldwide.
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="text-indigo-950 font-bold text-lg">Enjoy Many Perks</h4>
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
            Become an instructor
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
