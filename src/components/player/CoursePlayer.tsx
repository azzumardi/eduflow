'use client';

import { useEffect } from 'react';
import { Course, Lesson } from '@/lib/dummyData';
import { CurriculumSidebar } from './CurriculumSidebar';
import { LessonViewer } from './LessonViewer';
import { usePlayerStore } from '@/stores/player-store';
import { trpc } from '@/lib/trpc/client';
import { ChevronLeft, Menu, PlayCircle, Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { useTranslations } from 'next-intl';

interface CoursePlayerProps {
  course: Course;
  userId: string;
  locale: string;
}

export function CoursePlayer({ course, userId, locale }: CoursePlayerProps) {
  const t = useTranslations('player');
  const router = useRouter();
  
  const {
    activeLessonId,
    setActiveLessonId,
    sidebarOpen,
    toggleSidebar,
    autoplay,
    setAutoplay,
    initializeLocalProgress,
  } = usePlayerStore();

  // 1. Fetch enrollment & progress from TRPC
  const { data, isLoading, refetch } = trpc.player.getEnrollment.useQuery(
    { courseId: course.id, userId },
    { enabled: !!userId }
  );

  const enrollMutation = trpc.player.enroll.useMutation({
    onSuccess: () => refetch(),
  });

  // 2. Initialize Zustand local progress once data loads
  useEffect(() => {
    if (data?.progress) {
      initializeLocalProgress(data.progress);
    }
  }, [data, initializeLocalProgress]);

  // Flatten all lessons across modules for easy search/navigation
  const allLessons = course.modules?.flatMap((m) => m.lessons) || [];

  // 3. Set first lesson as active on load if none selected
  useEffect(() => {
    if (!activeLessonId && allLessons.length > 0) {
      // Find first incomplete or fallback to first
      const firstIncomplete = allLessons.find(
        (l) => !data?.progress[l.id]?.isCompleted
      );
      setActiveLessonId(firstIncomplete?.id || allLessons[0].id);
    }
  }, [activeLessonId, allLessons, data, setActiveLessonId]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="w-10 h-10 animate-spin text-purple-600" />
          <p className="text-gray-500 font-medium">{t('loading')}</p>
        </div>
      </div>
    );
  }

  // Handle Free vs Paid enrollment checks
  const isEnrolled = data?.isEnrolled || course.price === 0;

  if (!isEnrolled) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
        <div className="max-w-md w-full bg-white rounded-3xl p-8 border border-gray-100 shadow-xl text-center space-y-6">
          <div className="w-16 h-16 bg-purple-50 text-purple-600 rounded-full flex items-center justify-center mx-auto">
            <PlayCircle className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-bold text-indigo-950">{t('notEnrolled')}</h2>
          <p className="text-gray-500">{t('buyNow')}</p>
          <Button
            onClick={() => enrollMutation.mutate({ courseId: course.id, userId })}
            className="w-full bg-purple-600 hover:bg-purple-700 text-white rounded-full py-6 text-lg font-bold"
            disabled={enrollMutation.isLoading}
          >
            {enrollMutation.isLoading ? t('loading') : t('buyNow').split(' ')[0] + ' ' + t('buyNow').split(' ')[1]}
          </Button>
        </div>
      </div>
    );
  }

  // Find active lesson details
  const activeLessonIndex = allLessons.findIndex((l) => l.id === activeLessonId);
  const activeLesson = allLessons[activeLessonIndex];
  const prevLesson = activeLessonIndex > 0 ? allLessons[activeLessonIndex - 1] : undefined;
  const nextLesson = activeLessonIndex < allLessons.length - 1 ? allLessons[activeLessonIndex + 1] : undefined;

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Header Bar */}
      <header className="h-20 bg-white border-b border-gray-100 flex items-center justify-between px-6 z-20">
        <div className="flex items-center gap-4">
          <button
            onClick={() => router.push(`/${locale}/dashboard/student`)}
            className="p-2 text-gray-500 hover:bg-gray-100 rounded-full transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div>
            <h2 className="font-extrabold text-indigo-950 text-base lg:text-lg max-w-xs md:max-w-md lg:max-w-xl truncate">
              {course.title}
            </h2>
            <p className="text-xs text-gray-400">oleh {course.instructor}</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          {/* Autoplay setting */}
          <div className="flex items-center gap-2 border border-gray-100 px-4 py-2 rounded-full text-xs font-semibold text-gray-600 bg-gray-50/50">
            <span className="hidden sm:inline">Autoplay</span>
            <input
              type="checkbox"
              checked={autoplay}
              onChange={(e) => setAutoplay(e.target.checked)}
              className="accent-purple-600 cursor-pointer h-4 w-4"
            />
          </div>

          {/* Toggle Sidebar hamburger */}
          <Button
            onClick={toggleSidebar}
            variant="ghost"
            size="icon"
            className="rounded-full text-gray-600 hover:bg-gray-100"
          >
            <Menu className="w-5 h-5" />
          </Button>
        </div>
      </header>

      {/* Main split layout */}
      <div className="flex flex-col lg:flex-row flex-1">
        {course.modules && <CurriculumSidebar modules={course.modules} />}
        
        {activeLesson ? (
          <LessonViewer
            courseId={course.id}
            userId={userId}
            lesson={activeLesson}
            prevLesson={prevLesson}
            nextLesson={nextLesson}
          />
        ) : (
          <div className="flex-1 flex items-center justify-center bg-gray-50/50">
            <p className="text-gray-400">Pilih lesson dari menu kurikulum untuk memulai.</p>
          </div>
        )}
      </div>
    </div>
  );
}
