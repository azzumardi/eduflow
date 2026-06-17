import { notFound } from 'next/navigation';
import { courses } from '@/lib/dummyData';
import { Navbar } from '@/components/ui/Navbar';
import { Footer } from '@/components/ui/Footer';

export const revalidate = 60;

export async function generateMetadata(props: { params: Promise<{ slug: string }> }) {
  const params = await props.params;
  const course = courses.find((c) => c.slug === params.slug);
  return {
    title: `${course?.title || 'Course'} - EduFlow`,
    description: course?.description,
  };
}

export default async function CourseDetail(props: { params: Promise<{ slug: string }> }) {
  const params = await props.params;
  const course = courses.find((c) => c.slug === params.slug);
  if (!course) notFound();

  return (
    <>
      <Navbar />
      <article className="max-w-4xl mx-auto py-12 px-6">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">{course.title}</h1>
          <p className="text-muted-foreground">oleh <span className="text-foreground font-medium">{course.instructor}</span></p>
        </div>
        
        <img src={course.thumbnail} alt={course.title} className="w-full h-96 object-cover rounded-xl mb-8 shadow-md" />
        
        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-6">
            <h2 className="text-2xl font-bold">Tentang Kursus</h2>
            <p className="leading-relaxed text-muted-foreground whitespace-pre-wrap">
              {course.description}
            </p>
          </div>
          
          <div className="border p-6 rounded-xl bg-card h-fit sticky top-8">
            <p className="text-sm text-muted-foreground mb-1">Harga</p>
            <p className="text-3xl font-bold mb-6">
              {course.price === 0 ? 'Gratis' : `Rp ${course.price.toLocaleString('id-ID')}`}
            </p>
            <button className="w-full py-3 bg-primary text-white rounded-lg font-semibold hover:bg-primary/90 transition">
              {course.price === 0 ? 'Mulai Belajar Sekarang' : 'Beli Sekarang'}
            </button>
            <div className="mt-4 text-xs text-center text-muted-foreground">
              Akses selamanya • Sertifikat selesai
            </div>
          </div>
        </div>
      </article>
      <Footer />
    </>
  );
}
