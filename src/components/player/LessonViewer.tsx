'use client';

import { Lesson } from '@/lib/dummyData';
import { VideoPlayer } from './VideoPlayer';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight, Check } from 'lucide-react';
import { trpc } from '@/lib/trpc/client';
import { usePlayerStore } from '@/stores/player-store';
import { useTranslations } from 'next-intl';

interface LessonViewerProps {
  courseId: string;
  userId: string;
  lesson: Lesson;
  prevLesson?: Lesson;
  nextLesson?: Lesson;
}

export function LessonViewer({
  courseId,
  userId,
  lesson,
  prevLesson,
  nextLesson,
}: LessonViewerProps) {
  const t = useTranslations('player');
  const { setActiveLessonId, localProgress, setLocalProgress } = usePlayerStore();
  const markCompleteMutation = trpc.player.markComplete.useMutation();

  const progress = localProgress[lesson.id] || { lastWatchedSecond: 0, isCompleted: false };
  const isCompleted = progress.isCompleted;

  const handleMarkCompleteText = () => {
    markCompleteMutation.mutate({
      userId,
      courseId,
      lessonId: lesson.id,
    });
    setLocalProgress(lesson.id, {
      lastWatchedSecond: 0,
      isCompleted: true,
    });
  };

  return (
    <div className="flex-1 overflow-y-auto h-[calc(100vh-5rem)] bg-gray-50/30 p-6 lg:p-10">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Navigation Top bar */}
        <div className="flex items-center justify-between">
          <Button
            onClick={() => prevLesson && setActiveLessonId(prevLesson.id)}
            disabled={!prevLesson}
            variant="outline"
            className="flex items-center gap-2 rounded-full px-5"
          >
            <ChevronLeft className="w-4 h-4" />
            <span className="hidden sm:inline">{t('prev')}</span>
          </Button>

          <Button
            onClick={() => nextLesson && setActiveLessonId(nextLesson.id)}
            disabled={!nextLesson}
            variant="outline"
            className="flex items-center gap-2 rounded-full px-5"
          >
            <span className="hidden sm:inline">{t('next')}</span>
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>

        {/* Lesson Media / Body */}
        <div className="bg-white rounded-2xl p-6 lg:p-8 border border-gray-100 shadow-sm space-y-6">
          {lesson.type === 'video' && lesson.videoUrl ? (
            <VideoPlayer
              courseId={courseId}
              userId={userId}
              lessonId={lesson.id}
              videoUrl={lesson.videoUrl}
              initialTime={progress.lastWatchedSecond}
              nextLessonTitle={nextLesson?.title}
              onNextLesson={() => nextLesson && setActiveLessonId(nextLesson.id)}
            />
          ) : (
            <div className="space-y-6">
              <div className="prose prose-purple max-w-none">
                <p className="text-gray-700 leading-relaxed whitespace-pre-line text-lg">
                  {lesson.content || 'No text content available for this lesson.'}
                </p>
              </div>

              <div className="pt-6 border-t border-gray-100 flex justify-end">
                <Button
                  onClick={handleMarkCompleteText}
                  disabled={isCompleted}
                  className={`rounded-full px-6 py-6 text-[15px] flex items-center gap-2 transition-all ${
                    isCompleted
                      ? 'bg-emerald-500 hover:bg-emerald-600 text-white'
                      : 'bg-purple-600 hover:bg-purple-700 text-white'
                  }`}
                >
                  {isCompleted ? (
                    <>
                      <Check className="w-4 h-4" />
                      {t('completed')}
                    </>
                  ) : (
                    'Tandai Selesai'
                  )}
                </Button>
              </div>
            </div>
          )}

          {/* Lesson Header Title */}
          <div className="space-y-3 pt-4">
            <h1 className="text-2xl lg:text-3xl font-extrabold text-indigo-950">
              {lesson.title}
            </h1>
            <p className="text-gray-500 text-sm">
              {lesson.type === 'video' ? 'Materi Video' : 'Materi Membaca'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
