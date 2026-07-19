'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { useTranslations } from 'next-intl';

interface NextLessonOverlayProps {
  nextLessonTitle: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export function NextLessonOverlay({ nextLessonTitle, onConfirm, onCancel }: NextLessonOverlayProps) {
  const t = useTranslations('player');
  const [seconds, setSeconds] = useState(5);

  useEffect(() => {
    if (seconds <= 0) {
      onConfirm();
      return;
    }

    const timer = setTimeout(() => {
      setSeconds((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [seconds, onConfirm]);

  return (
    <div className="absolute inset-0 bg-indigo-950/90 backdrop-blur-sm flex flex-col items-center justify-center text-white z-20 p-6 text-center transition-all animate-in fade-in duration-300">
      <div className="max-w-md space-y-6">
        <h3 className="text-xl font-medium text-purple-200">
          {t('lessonFinished')}
        </h3>
        <p className="text-2xl font-bold">
          {t('nextLessonIn', { seconds })}
        </p>
        <p className="text-lg text-gray-300 border border-white/10 rounded-xl px-4 py-3 bg-white/5 font-semibold">
          {nextLessonTitle}
        </p>
        <div className="flex justify-center gap-4">
          <Button
            onClick={onCancel}
            variant="ghost"
            className="text-white hover:bg-white/10 rounded-full px-6"
          >
            {t('cancel')}
          </Button>
          <Button
            onClick={onConfirm}
            className="bg-purple-600 hover:bg-purple-700 text-white rounded-full px-6"
          >
            {t('watchNow')}
          </Button>
        </div>
      </div>
    </div>
  );
}
