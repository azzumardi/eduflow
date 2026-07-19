'use client';

import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core';
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { ChevronDown, ChevronRight, Plus, Trash2, FileText, Video, HelpCircle } from 'lucide-react';
import { useState } from 'react';
import { useCourseBuilderStore, type CourseModule } from '@/stores/course-builder';
import { DragHandle } from './DragHandle';
import { LessonItem } from './LessonItem';

function SortableModule({ module }: { module: CourseModule }) {
  const [expanded, setExpanded] = useState(true);
  const {
    updateModuleTitle,
    removeModule,
    addLesson,
    setActiveLesson,
    removeLesson,
    activeLessonId,
    reorderLessons,
  } = useCourseBuilderStore();

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: module.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  function handleLessonDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    const oldIndex = module.lessons.findIndex((l) => l.id === active.id);
    const newIndex = module.lessons.findIndex((l) => l.id === over.id);
    if (oldIndex !== -1 && newIndex !== -1) {
      reorderLessons(module.id, oldIndex, newIndex);
    }
  }

  const lessonSensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`bg-white border rounded-xl overflow-hidden transition-shadow ${
        isDragging ? 'shadow-xl z-50 opacity-80' : 'shadow-sm'
      }`}
    >
      {/* Module header */}
      <div className="flex items-center gap-2 px-4 py-3 border-b bg-gray-50">
        <DragHandle {...attributes} {...listeners} />
        <button onClick={() => setExpanded(!expanded)} className="p-0.5 text-gray-400 hover:text-gray-600">
          {expanded ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
        </button>
        <input
          value={module.title}
          onChange={(e) => updateModuleTitle(module.id, e.target.value)}
          className="flex-1 font-medium text-sm bg-transparent border-0 focus:outline-none focus:ring-0"
          placeholder="Nama modul"
        />
        <span className="text-xs text-gray-400">{module.lessons.length} lesson{module.lessons.length !== 1 ? 's' : ''}</span>
        <button
          onClick={() => {
            if (confirm('Hapus modul ini?')) removeModule(module.id);
          }}
          className="p-1 text-gray-400 hover:text-red-500"
          title="Hapus modul"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>

      {/* Lessons */}
      {expanded && (
        <div className="p-2 space-y-0.5">
          <DndContext
            sensors={lessonSensors}
            collisionDetection={closestCenter}
            onDragEnd={handleLessonDragEnd}
          >
            <SortableContext
              items={module.lessons.map((l) => l.id)}
              strategy={verticalListSortingStrategy}
            >
              {module.lessons.map((lesson) => (
                <LessonItem
                  key={lesson.id}
                  lesson={lesson}
                  isActive={activeLessonId === lesson.id}
                  onClick={() => setActiveLesson(lesson.id)}
                  onRemove={() => removeLesson(module.id, lesson.id)}
                />
              ))}
            </SortableContext>
          </DndContext>

          {module.lessons.length === 0 && (
            <p className="text-xs text-gray-400 text-center py-3">Belum ada lesson. Tambah lesson baru di bawah.</p>
          )}

          {/* Add lesson buttons */}
          <div className="flex gap-1 pt-2 border-t mt-2">
            <button
              onClick={() => addLesson(module.id, 'video')}
              className="flex items-center gap-1 px-2 py-1.5 text-xs text-gray-500 hover:text-purple-600 hover:bg-purple-50 rounded transition-colors"
            >
              <Video className="w-3.5 h-3.5" /> Video
            </button>
            <button
              onClick={() => addLesson(module.id, 'text')}
              className="flex items-center gap-1 px-2 py-1.5 text-xs text-gray-500 hover:text-purple-600 hover:bg-purple-50 rounded transition-colors"
            >
              <FileText className="w-3.5 h-3.5" /> Teks
            </button>
            <button
              onClick={() => addLesson(module.id, 'quiz')}
              className="flex items-center gap-1 px-2 py-1.5 text-xs text-gray-500 hover:text-purple-600 hover:bg-purple-50 rounded transition-colors"
            >
              <HelpCircle className="w-3.5 h-3.5" /> Kuis
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export function ModuleList() {
  const { modules, addModule, reorderModules } = useCourseBuilderStore();

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    const oldIndex = modules.findIndex((m) => m.id === active.id);
    const newIndex = modules.findIndex((m) => m.id === over.id);
    if (oldIndex !== -1 && newIndex !== -1) {
      reorderModules(oldIndex, newIndex);
    }
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-gray-900">Kurikulum</h3>
        <button
          onClick={addModule}
          className="flex items-center gap-1.5 text-sm text-purple-600 hover:text-purple-700 font-medium"
        >
          <Plus className="w-4 h-4" /> Tambah Modul
        </button>
      </div>

      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext items={modules.map((m) => m.id)} strategy={verticalListSortingStrategy}>
          {modules.map((module) => (
            <SortableModule key={module.id} module={module} />
          ))}
        </SortableContext>
      </DndContext>

      {modules.length === 0 && (
        <p className="text-sm text-gray-400 text-center py-8">
          Belum ada modul. Klik &quot;Tambah Modul&quot; untuk mulai.
        </p>
      )}
    </div>
  );
}
