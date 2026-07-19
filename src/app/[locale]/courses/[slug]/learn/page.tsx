import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/lib/auth';
import { notFound, redirect } from 'next/navigation';
import { courses } from '@/lib/dummyData';
import { CoursePlayer } from '@/components/player/CoursePlayer';

interface LearnPageProps {
  params: Promise<{ slug: string; locale: string }>;
}

export default async function LearnPage({ params }: LearnPageProps) {
  const { slug, locale } = await params;
  const session = await getServerSession(authOptions);

  if (!session || !session.user) {
    redirect(`/${locale}/auth/login?callbackUrl=/${locale}/courses/${slug}/learn`);
  }

  const course = courses.find((c) => c.slug === slug);

  if (!course) {
    notFound();
  }

  const userId = (session.user as any).id || '1';

  return <CoursePlayer course={course} userId={userId} locale={locale} />;
}
