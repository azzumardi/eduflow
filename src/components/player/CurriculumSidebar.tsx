'use client';

import { useState } from 'react';
import { Module, Lesson } from '@/lib/dummyData';
import { usePlayerStore } from '@/stores/player-store';
import { ChevronDown, ChevronRight, Video, FileText, CheckCircle2, Circle } from 'lucide-react';
import { useTranslations } from 'next-intl';

interface CurriculumSidebarProps {
  modules: Module[];
}

export function CurriculumSidebar({ modules }: CurriculumSidebarProps) {
  const t = useTranslations('player');
  const { activeLessonId, setActiveLessonId, localProgress, sidebarOpen } = usePlayerStore();
  
  // Track expanded state for modules. Default first module expanded.
  const [expandedModules, setExpandedModules] = useState<Record<string, boolean>>({
    [modules[0]?.id || '']: true,
  });

  const toggleModule = (moduleId: string) => {
    setExpandedModules((prev) => ({
      ...prev,
      [moduleId]: !prev[moduleId],
    }));
  };

  const getLessonIcon = (type: Lesson['type'], isCompleted: boolean) => {
    if (isCompleted) {
      return <CheckCircle2 className="w-5 h-5 text-emerald-500 fill-emerald-50" />;
    }
    switch (type) {
      case 'video':
        return <Video className="w-5 h-5 text-purple-600" />;
      case 'text':
        return <FileText className="w-5 h-5 text-blue-500" />;
      default:
        return <Circle className="w-5 h-5 text-gray-400" />;
    }
  };

  if (!sidebarOpen) return null;

  return (
    <aside className="w-full lg:w-80 flex-shrink-0 bg-white border-r border-gray-100 h-[calc(100vh-5rem)] overflow-y-auto z-10">
      <div className="p-6 border-b border-gray-100">
        <h3 className="font-bold text-indigo-950 text-lg">Kurikulum</h3>
      </div>
      <div className="divide-y divide-gray-100">
        {modules.map((mod) => {
          const isExpanded = expandedModules[mod.id];
          return (
            <div key={mod.id} className="flex flex-col">
              {/* Module Header */}
              <button
                onClick={() => toggleModule(mod.id)}
                className="flex items-center justify-between p-5 bg-gray-50/50 hover:bg-gray-50 transition-colors w-full text-left"
              >
                <span className="font-semibold text-indigo-950 text-sm max-w-[80%]">
                  {mod.title}
                </span>
                {isExpanded ? (
                  <ChevronDown className="w-4 h-4 text-gray-500" />
                ) : (
                  <ChevronRight className="w-4 h-4 text-gray-500" />
                )}
              </button>

              {/* Module Lessons */}
              {isExpanded && (
                <div className="flex flex-col bg-white">
                  {mod.lessons.map((lesson) => {
                    const progress = localProgress[lesson.id] || { lastWatchedSecond: 0, isCompleted: false };
                    const isCompleted = progress.isCompleted;
                    const isActive = activeLessonId === lesson.id;

                    return (
                      <button
                        key={lesson.id}
                        onClick={() => setActiveLessonId(lesson.id)}
                        className={`flex items-start gap-3 px-6 py-4 text-left border-l-4 transition-all hover:bg-purple-50/30 ${
                          isActive
                            ? 'border-purple-600 bg-purple-50/50 text-purple-950'
                            : 'border-transparent text-gray-700'
                        }`}
                      >
                        <div className="mt-0.5 flex-shrink-0">
                          {getLessonIcon(lesson.type, isCompleted)}
                        </div>
                        <div className="space-y-1">
                          <p className={`text-sm font-medium ${isActive ? 'text-purple-950 font-bold' : 'text-gray-700'}`}>
                            {lesson.title}
                          </p>
                          <p className="text-xs text-gray-400">
                            {lesson.type === 'video' 
                              ? `${Math.floor(lesson.duration / 60)}m ${lesson.duration % 60}s` 
                              : t('textLesson')}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </aside>
  );
}
