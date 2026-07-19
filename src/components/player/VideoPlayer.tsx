'use client';

import { useEffect, useRef, useState } from 'react';
import { trpc } from '@/lib/trpc/client';
import { NextLessonOverlay } from './NextLessonOverlay';
import { usePlayerStore } from '@/stores/player-store';
import { Loader2 } from 'lucide-react';
import { useTranslations } from 'next-intl';

interface VideoPlayerProps {
  courseId: string;
  userId: string;
  lessonId: string;
  videoUrl: string;
  initialTime: number;
  nextLessonTitle?: string;
  onNextLesson?: () => void;
}

export function VideoPlayer({
  courseId,
  userId,
  lessonId,
  videoUrl,
  initialTime,
  nextLessonTitle,
  onNextLesson,
}: VideoPlayerProps) {
  const t = useTranslations('player');
  const videoRef = useRef<HTMLVideoElement>(null);
  const [loading, setLoading] = useState(true);
  const [showOverlay, setShowOverlay] = useState(false);
  const [hasCompleted, setHasCompleted] = useState(false);
  const lastSavedTime = useRef(0);
  
  const saveProgressMutation = trpc.player.saveProgress.useMutation();
  const markCompleteMutation = trpc.player.markComplete.useMutation();
  const { setLocalProgress, localProgress, autoplay } = usePlayerStore();

  // Reset overlay & completion flags on lesson change
  useEffect(() => {
    setShowOverlay(false);
    setHasCompleted(false);
    setLoading(true);
    lastSavedTime.current = 0;
  }, [lessonId]);

  // Handle setting initial time after video metadata has loaded
  const handleLoadedMetadata = () => {
    setLoading(false);
    if (videoRef.current) {
      videoRef.current.currentTime = initialTime;
      lastSavedTime.current = initialTime;
    }
  };

  const handleTimeUpdate = () => {
    if (!videoRef.current) return;
    const video = videoRef.current;
    const currentTime = Math.floor(video.currentTime);
    const duration = video.duration;

    if (isNaN(duration) || duration <= 0) return;

    // Save progress throttled: every 5 seconds
    if (Math.abs(currentTime - lastSavedTime.current) >= 5) {
      lastSavedTime.current = currentTime;
      saveProgressMutation.mutate({
        userId,
        courseId,
        lessonId,
        lastWatchedSecond: currentTime,
      });
      // Sync local Zustand cache
      const isCompleted = localProgress[lessonId]?.isCompleted || false;
      setLocalProgress(lessonId, { lastWatchedSecond: currentTime, isCompleted });
    }

    // Auto mark complete when student watched >= 80%
    if (!hasCompleted && currentTime / duration >= 0.8) {
      setHasCompleted(true);
      markCompleteMutation.mutate({
        userId,
        courseId,
        lessonId,
      });
      const currentProgress = localProgress[lessonId]?.lastWatchedSecond || currentTime;
      setLocalProgress(lessonId, { lastWatchedSecond: currentProgress, isCompleted: true });
    }
  };

  const handleEnded = () => {
    if (autoplay && onNextLesson && nextLessonTitle) {
      setShowOverlay(true);
    }
  };

  return (
    <div className="relative w-full aspect-video bg-black rounded-2xl overflow-hidden shadow-lg group border border-gray-100">
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-950 text-white z-10">
          <Loader2 className="w-10 h-10 animate-spin text-purple-500" />
        </div>
      )}
      <video
        ref={videoRef}
        key={lessonId}
        src={videoUrl}
        className="w-full h-full object-cover"
        controls
        onLoadedMetadata={handleLoadedMetadata}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
      />

      {showOverlay && onNextLesson && nextLessonTitle && (
        <NextLessonOverlay
          nextLessonTitle={nextLessonTitle}
          onConfirm={() => {
            setShowOverlay(false);
            onNextLesson();
          }}
          onCancel={() => setShowOverlay(false)}
        />
      )}
    </div>
  );
}
