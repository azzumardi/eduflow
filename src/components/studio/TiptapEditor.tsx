'use client';

import type { Lesson } from '@/stores/course-builder';

interface TiptapEditorProps {
  lesson: Lesson;
  onUpdate: (data: Partial<Lesson>) => void;
}

export function TiptapEditor({ lesson, onUpdate }: TiptapEditorProps) {
  return (
    <div className="space-y-4">
      <input
        type="text"
        value={lesson.title}
        onChange={(e) => onUpdate({ title: e.target.value })}
        placeholder="Judul lesson..."
        className="w-full text-lg font-semibold border-0 border-b border-gray-200 pb-2 focus:outline-none focus:border-purple-500 bg-transparent"
      />

      <div className="border rounded-lg overflow-hidden">
        {/* Toolbar */}
        <div className="flex items-center gap-1 px-3 py-2 border-b bg-gray-50">
          <button
            type="button"
            onMouseDown={(e) => { e.preventDefault(); document.execCommand('bold'); }}
            className="p-1.5 hover:bg-gray-200 rounded text-sm font-bold"
            title="Bold"
          >
            B
          </button>
          <button
            type="button"
            onMouseDown={(e) => { e.preventDefault(); document.execCommand('italic'); }}
            className="p-1.5 hover:bg-gray-200 rounded text-sm italic"
            title="Italic"
          >
            I
          </button>
          <span className="w-px h-5 bg-gray-300 mx-1" />
          <button
            type="button"
            onMouseDown={(e) => { e.preventDefault(); document.execCommand('insertUnorderedList'); }}
            className="p-1.5 hover:bg-gray-200 rounded text-sm"
            title="Bullet List"
          >
            •≡
          </button>
          <button
            type="button"
            onMouseDown={(e) => { e.preventDefault(); document.execCommand('insertOrderedList'); }}
            className="p-1.5 hover:bg-gray-200 rounded text-sm"
            title="Numbered List"
          >
            1.
          </button>
        </div>

        <textarea
          value={lesson.content}
          onChange={(e) => onUpdate({ content: e.target.value })}
          placeholder="Tulis konten lesson di sini... (Markdown/HTML supported)"
          className="w-full min-h-[300px] p-4 focus:outline-none resize-y font-mono text-sm"
        />
      </div>

      <p className="text-xs text-gray-400">
        {lesson.type === 'text'
          ? 'Konten teks — siswa akan membaca ini.'
          : 'Konten teks pendukung untuk lesson video.'}
      </p>
    </div>
  );
}
