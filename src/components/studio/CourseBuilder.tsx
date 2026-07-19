'use client';

import { useState } from 'react';
import { Save, Eye, ArrowLeft, HelpCircle } from 'lucide-react';
import { useCourseBuilderStore } from '@/stores/course-builder';
import { ModuleList } from './ModuleList';
import { TiptapEditor } from './TiptapEditor';
import { VideoUploader } from './VideoUploader';
import { Button } from '@/components/ui/button';
import { trpc } from '@/lib/trpc/client';

export function CourseBuilder() {
  const {
    courseTitle,
    setCourseTitle,
    modules,
    activeLessonId,
    setActiveLesson,
    updateLesson,
    isDirty,
    markDirty,
  } = useCourseBuilderStore();

  // Find active lesson with its parent module
  let activeLesson = null;
  let parentModuleId: string | null = null;
  for (const mod of modules) {
    const found = mod.lessons.find((l) => l.id === activeLessonId);
    if (found) {
      activeLesson = found;
      parentModuleId = mod.id;
      break;
    }
  }

  const saveMutation = trpc.studio.saveCourse.useMutation();

  async function handleSave() {
    try {
      await saveMutation.mutateAsync({
        title: courseTitle,
        modules: modules.map((m) => ({
          id: m.id,
          title: m.title,
          status: m.status,
          lessons: m.lessons.map((l) => ({
            id: l.id,
            title: l.title,
            type: l.type,
            content: l.content,
            videoUrl: l.videoUrl,
            videoStatus: l.videoStatus,
          })),
        })),
      });
      markDirty();
    } catch {
      // Error handled by React Query
    }
  }

  return (
    <div className="flex h-[calc(100vh-5rem)]">
      {/* Left sidebar — curriculum */}
      <aside className="w-[420px] shrink-0 border-r bg-gray-50 overflow-y-auto p-4 space-y-4">
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">Judul Course</label>
          <input
            type="text"
            value={courseTitle}
            onChange={(e) => setCourseTitle(e.target.value)}
            placeholder="e.g. React untuk Pemula"
            className="w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>
        <ModuleList />
      </aside>

      {/* Main content — lesson editor */}
      <main className="flex-1 overflow-y-auto p-6">
        <div className="max-w-4xl mx-auto space-y-6">
          {/* Toolbar */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setActiveLesson(null)}
                className="text-gray-400 hover:text-gray-600"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <div>
                <h2 className="text-lg font-bold text-gray-900">
                  {activeLesson ? 'Edit Lesson' : courseTitle || 'Course Builder'}
                </h2>
                <p className="text-sm text-gray-500">
                  {activeLesson
                    ? `Mengedit: ${activeLesson.title}`
                    : 'Pilih lesson dari kurikulum untuk mulai mengedit'}
                </p>
              </div>
            </div>
            <Button
              onClick={handleSave}
              disabled={saveMutation.isPending || !isDirty}
              className="flex items-center gap-2"
            >
              <Save className="w-4 h-4" />
              {saveMutation.isPending ? 'Menyimpan...' : 'Simpan'}
            </Button>
          </div>

          {/* Editor area */}
          {activeLesson && parentModuleId ? (
            <div className="space-y-6">
              {/* Lesson type indicator */}
              <div className="flex items-center gap-2">
                <span className="text-xs font-medium uppercase tracking-wider text-gray-400">
                  {activeLesson.type === 'video' ? 'Lesson Video' : activeLesson.type === 'text' ? 'Lesson Teks' : 'Kuis'}
                </span>
              </div>

              {/* Video uploader for video lessons */}
              {activeLesson.type === 'video' && (
                <VideoUploader
                  videoUrl={activeLesson.videoUrl}
                  videoStatus={activeLesson.videoStatus}
                  uploadProgress={activeLesson.uploadProgress}
                  onUpload={(file) => {
                    updateLesson(parentModuleId, activeLesson.id, {
                      videoStatus: 'uploading',
                      uploadProgress: 0,
                    });
                    let progress = 0;
                    const interval = setInterval(() => {
                      progress += 10;
                      updateLesson(parentModuleId, activeLesson.id, {
                        uploadProgress: progress,
                        videoStatus: progress >= 100 ? 'processing' : 'uploading',
                      });
                      if (progress >= 100) {
                        clearInterval(interval);
                        setTimeout(() => {
                          updateLesson(parentModuleId, activeLesson.id, {
                            videoStatus: 'ready',
                            videoUrl: URL.createObjectURL(file),
                          });
                        }, 1500);
                      }
                    }, 300);
                  }}
                  onRemove={() =>
                    updateLesson(parentModuleId, activeLesson.id, {
                      videoUrl: undefined,
                      videoStatus: 'idle',
                      uploadProgress: 0,
                    })
                  }
                />
              )}

              {/* Tiptap editor for text content */}
              {(activeLesson.type === 'text' || activeLesson.type === 'video') && (
                <TiptapEditor
                  lesson={activeLesson}
                  onUpdate={(data) => updateLesson(parentModuleId, activeLesson.id, data)}
                />
              )}

              {/* Quiz placeholder */}
              {activeLesson.type === 'quiz' && (
                <div className="text-center py-12 text-gray-400 border-2 border-dashed rounded-lg">
                  <HelpCircle className="w-12 h-12 mx-auto mb-3" />
                  <p className="font-medium">Kuis — coming soon</p>
                  <p className="text-sm">Fitur kuis akan tersedia di update berikutnya.</p>
                </div>
              )}
            </div>
          ) : (
            <div className="text-center py-20 text-gray-400">
              <Eye className="w-16 h-16 mx-auto mb-4 text-gray-300" />
              <h3 className="text-lg font-medium text-gray-500">Pilih Lesson</h3>
              <p className="text-sm">Klik lesson di kurikulum untuk mulai mengedit konten.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
