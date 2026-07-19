import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { courses } from '@/lib/dummyData';
import { LogoutButton } from '@/components/auth/LogoutButton';
import { CourseProgressBar } from '@/components/player/CourseProgressBar';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

interface StudentDashboardProps {
  params: Promise<{ locale: string }>;
}

export default async function StudentDashboard({ params }: StudentDashboardProps) {
  const { locale } = await params;
  const session = await getServerSession(authOptions);

  if (!session || !session.user) {
    redirect(`/${locale}/auth/login?callbackUrl=/${locale}/dashboard/student`);
  }

  const userId = (session.user as any).id || '1';

  return (
    <div className="min-h-screen bg-gray-50/50">
      <div className="max-w-7xl mx-auto px-6 py-10 space-y-10">
        <div className="flex justify-between items-center bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
          <div>
            <h1 className="text-2xl font-bold text-indigo-950">Student Dashboard</h1>
            <p className="text-gray-500 text-sm">Selamat datang kembali, {session.user.name || 'Siswa'}!</p>
          </div>
          <LogoutButton />
        </div>

        <div className="space-y-6">
          <h2 className="text-xl font-bold text-indigo-950">Kursus Anda</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course) => (
              <div key={course.id} className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm flex flex-col justify-between space-y-6 hover:shadow-md transition-shadow">
                <div className="space-y-4">
                  <img src={course.thumbnail} alt={course.title} className="w-full h-40 object-cover rounded-2xl" />
                  <h3 className="font-extrabold text-indigo-950 text-lg leading-snug">{course.title}</h3>
                  <p className="text-gray-500 text-xs">oleh {course.instructor}</p>
                </div>
                
                <div className="space-y-4 pt-4 border-t border-gray-55">
                  <CourseProgressBar course={course} userId={userId} />
                  <Link href={`/${locale}/courses/${course.slug}/learn`} className="block">
                    <Button className="w-full bg-purple-600 hover:bg-purple-700 text-white rounded-full py-5 text-sm font-semibold">
                      Mulai Belajar
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

