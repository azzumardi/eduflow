'use client';

import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { FileText, Video, HelpCircle, Trash2 } from 'lucide-react';
import { type Lesson } from '@/stores/course-builder';
import { DragHandle } from './DragHandle';

interface LessonItemProps {
  lesson: Lesson;
  isActive: boolean;
  onClick: () => void;
  onRemove: () => void;
}

const typeIcons = {
  video: Video,
  text: FileText,
  quiz: HelpCircle,
};

const typeLabels: Record<string, string> = {
  video: 'Video',
  text: 'Teks',
  quiz: 'Kuis',
};

export function LessonItem({ lesson, isActive, onClick, onRemove }: LessonItemProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: lesson.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const Icon = typeIcons[lesson.type];

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`group flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors ${
        isDragging ? 'opacity-50 shadow-lg bg-white z-50' : ''
      } ${isActive ? 'bg-purple-50 text-purple-700' : 'hover:bg-gray-50 text-gray-700'}`}
    >
      <DragHandle {...attributes} {...listeners} />

      <button
        onClick={onClick}
        className="flex items-center gap-2 flex-1 text-left min-w-0"
      >
        <Icon className={`w-4 h-4 shrink-0 ${lesson.type === 'quiz' ? 'text-amber-500' : 'text-gray-400'}`} />
        <span className="truncate">{lesson.title}</span>
        <span className="text-xs text-gray-400 shrink-0 ml-auto">
          {typeLabels[lesson.type]}
        </span>
      </button>

      <button
        onClick={(e) => { e.stopPropagation(); onRemove(); }}
        className="p-1 opacity-0 group-hover:opacity-100 hover:text-red-500 transition-opacity"
        title="Hapus lesson"
      >
        <Trash2 className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
