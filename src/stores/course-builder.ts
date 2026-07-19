import { create } from 'zustand';

export type ModuleStatus = 'draft' | 'published';

export interface Lesson {
  id: string;
  title: string;
  type: 'video' | 'text' | 'quiz';
  content: string;
  videoUrl?: string;
  videoStatus?: 'idle' | 'uploading' | 'processing' | 'ready';
  uploadProgress?: number;
  duration?: string;
}

export interface CourseModule {
  id: string;
  title: string;
  status: ModuleStatus;
  lessons: Lesson[];
}

export type DragItem = {
  type: 'module' | 'lesson';
  moduleId: string;
  lessonId?: string;
};

interface CourseBuilderState {
  courseTitle: string;
  modules: CourseModule[];
  activeModuleId: string | null;
  activeLessonId: string | null;
  dragItem: DragItem | null;
  isDirty: boolean;

  // Actions
  setCourseTitle: (title: string) => void;
  addModule: () => void;
  removeModule: (moduleId: string) => void;
  updateModuleTitle: (moduleId: string, title: string) => void;
  addLesson: (moduleId: string, type: Lesson['type']) => void;
  removeLesson: (moduleId: string, lessonId: string) => void;
  updateLesson: (moduleId: string, lessonId: string, data: Partial<Lesson>) => void;
  setActiveModule: (moduleId: string | null) => void;
  setActiveLesson: (lessonId: string | null) => void;
  setDragItem: (item: DragItem | null) => void;
  reorderModules: (fromIndex: number, toIndex: number) => void;
  reorderLessons: (moduleId: string, fromIndex: number, toIndex: number) => void;
  markDirty: () => void;
}

let nextId = 1;
function genId() {
  return `_${nextId++}_${Date.now()}`;
}

export const useCourseBuilderStore = create<CourseBuilderState>((set) => ({
  courseTitle: '',
  modules: [
    {
      id: genId(),
      title: 'Modul 1',
      status: 'draft',
      lessons: [{ id: genId(), title: 'Lesson 1', type: 'video', content: '' }],
    },
  ],
  activeModuleId: null,
  activeLessonId: null,
  dragItem: null,
  isDirty: false,

  setCourseTitle: (title) => set({ courseTitle: title, isDirty: true }),

  addModule: () =>
    set((state) => ({
      modules: [
        ...state.modules,
        {
          id: genId(),
          title: `Modul ${state.modules.length + 1}`,
          status: 'draft',
          lessons: [],
        },
      ],
      isDirty: true,
    })),

  removeModule: (moduleId) =>
    set((state) => ({
      modules: state.modules.filter((m) => m.id !== moduleId),
      isDirty: true,
    })),

  updateModuleTitle: (moduleId, title) =>
    set((state) => ({
      modules: state.modules.map((m) => (m.id === moduleId ? { ...m, title } : m)),
      isDirty: true,
    })),

  addLesson: (moduleId, type) =>
    set((state) => ({
      modules: state.modules.map((m) =>
        m.id === moduleId
          ? {
              ...m,
              lessons: [
                ...m.lessons,
                {
                  id: genId(),
                  title: `Lesson ${m.lessons.length + 1}`,
                  type,
                  content: '',
                },
              ],
            }
          : m
      ),
      isDirty: true,
    })),

  removeLesson: (moduleId, lessonId) =>
    set((state) => ({
      modules: state.modules.map((m) =>
        m.id === moduleId
          ? { ...m, lessons: m.lessons.filter((l) => l.id !== lessonId) }
          : m
      ),
      isDirty: true,
    })),

  updateLesson: (moduleId, lessonId, data) =>
    set((state) => ({
      modules: state.modules.map((m) =>
        m.id === moduleId
          ? {
              ...m,
              lessons: m.lessons.map((l) => (l.id === lessonId ? { ...l, ...data } : l)),
            }
          : m
      ),
      isDirty: true,
    })),

  setActiveModule: (moduleId) => set({ activeModuleId: moduleId }),
  setActiveLesson: (lessonId) => set({ activeLessonId: lessonId, activeModuleId: null }),
  setDragItem: (item) => set({ dragItem: item }),

  reorderModules: (fromIndex, toIndex) =>
    set((state) => {
      const modules = [...state.modules];
      const [moved] = modules.splice(fromIndex, 1);
      modules.splice(toIndex, 0, moved);
      return { modules, isDirty: true };
    }),

  reorderLessons: (moduleId, fromIndex, toIndex) =>
    set((state) => ({
      modules: state.modules.map((m) => {
        if (m.id !== moduleId) return m;
        const lessons = [...m.lessons];
        const [moved] = lessons.splice(fromIndex, 1);
        lessons.splice(toIndex, 0, moved);
        return { ...m, lessons };
      }),
      isDirty: true,
    })),

  markDirty: () => set({ isDirty: true }),
}));
