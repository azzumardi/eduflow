import { Course } from '@/lib/dummyData';

export function CourseCard({ course }: { course: Course }) {
  return (
    <div className="border rounded-lg overflow-hidden bg-card hover:shadow-lg transition flex flex-col h-full">
      <img src={course.thumbnail} alt={course.title} className="w-full h-48 object-cover" />
      <div className="p-4 flex flex-col flex-1 justify-between">
        <div>
          <h3 className="font-semibold text-lg line-clamp-2">{course.title}</h3>
          <p className="text-sm text-muted-foreground">{course.instructor}</p>
        </div>
        <div className="flex justify-between items-center mt-4 pt-2 border-t">
          <span className="font-bold text-primary">
            {course.price === 0 ? 'Gratis' : `Rp ${course.price.toLocaleString('id-ID')}`}
          </span>
          <span className="text-sm text-yellow-500">{'★'.repeat(course.rating)}</span>
        </div>
      </div>
    </div>
  );
}
