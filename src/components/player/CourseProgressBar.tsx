'use client';

import { trpc } from '@/lib/trpc/client';
import { Course } from '@/lib/dummyData';

interface CourseProgressBarProps {
  course: Course;
  userId: string;
}

export function CourseProgressBar({ course, userId }: CourseProgressBarProps) {
  const { data, isLoading } = trpc.player.getEnrollment.useQuery(
    { courseId: course.id, userId },
    { enabled: !!userId }
  );

  if (isLoading || !data) {
    return (
      <div className="w-full bg-gray-100 h-2.5 rounded-full animate-pulse" />
    );
  }

  const allLessons = course.modules?.flatMap((m) => m.lessons) || [];
  if (allLessons.length === 0) return null;

  const completedCount = allLessons.filter(
    (l) => data.progress[l.id]?.isCompleted
  ).length;

  const percentage = Math.round((completedCount / allLessons.length) * 100);

  return (
    <div className="space-y-2">
      <div className="flex justify-between text-xs font-semibold">
        <span className="text-gray-500">Progress Belajar</span>
        <span className="text-purple-600 font-bold">{percentage}%</span>
      </div>
      <div className="w-full bg-gray-100 h-2.5 rounded-full overflow-hidden">
        <div
          className="bg-purple-600 h-full rounded-full transition-all duration-500"
          style={{ width: `${percentage}%` }}
        />
      </div>
      <p className="text-[11px] text-gray-400">
        {completedCount} dari {allLessons.length} materi selesai
      </p>
    </div>
  );
}
