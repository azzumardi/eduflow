import { Star, Users, BookOpen } from 'lucide-react';

export function PopularCourses() {
  const courses = [
    {
      title: 'Web Design & Development',
      instructor: 'A. Morgan',
      price: '$560.00',
      lectures: 25,
      students: 185,
      rating: 5,
    },
    {
      title: 'Wireframing & Prototyping',
      instructor: 'Jordan He',
      price: '$160.00',
      lectures: 8,
      students: 400,
      rating: 4,
    },
    {
      title: 'Python For Data Science',
      instructor: 'Alex Taylor',
      price: '$432.00',
      lectures: 15,
      students: 150,
      rating: 5,
    },
  ];

  return (
    <section className="py-20 bg-purple-50/50">
      <div className="max-w-7xl mx-auto px-6 space-y-12">
        <div className="text-center space-y-4">
          <h2 className="text-4xl font-bold text-indigo-950">Our Popular Courses</h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Discover our most sought-after courses, carefully curated to meet the demands of today's learners.
            Dive into engaging content crafted for success in every step of your educational journey.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course) => (
            <div key={course.title} className="bg-white rounded-3xl p-4 shadow-sm hover:shadow-xl transition-shadow group">
              <div className="relative aspect-[4/3] rounded-2xl bg-gray-200 overflow-hidden mb-6">
                 {/* Course Image Placeholder */}
                 <div className="w-full h-full flex items-center justify-center text-gray-400">
                   [Course Image]
                 </div>
              </div>
              <div className="space-y-4 px-2">
                <div className="flex items-center gap-4">
                  <span className="bg-purple-50 text-purple-600 text-[10px] font-bold px-3 py-1 rounded-full flex items-center gap-1">
                    <BookOpen className="w-3 h-3" /> {course.lectures} Classes
                  </span>
                  <span className="bg-purple-50 text-purple-600 text-[10px] font-bold px-3 py-1 rounded-full flex items-center gap-1">
                    <Users className="w-3 h-3" /> {course.students} Students
                  </span>
                </div>
                <h3 className="text-xl font-bold text-indigo-950 group-hover:text-purple-600 transition-colors">
                  {course.title}
                </h3>
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-4 h-4 ${i < course.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-200'}`} />
                  ))}
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <span className="text-2xl font-bold text-purple-600">{course.price}</span>
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-gray-200" />
                    <span className="text-sm font-semibold text-indigo-950">{course.instructor}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
