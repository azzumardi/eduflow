import { create } from 'zustand';

interface PlayerState {
  activeLessonId: string | null;
  sidebarOpen: boolean;
  autoplay: boolean;
  localProgress: Record<string, { lastWatchedSecond: number; isCompleted: boolean }>;

  // Actions
  setActiveLessonId: (id: string | null) => void;
  toggleSidebar: () => void;
  setAutoplay: (autoplay: boolean) => void;
  setLocalProgress: (lessonId: string, data: { lastWatchedSecond: number; isCompleted: boolean }) => void;
  initializeLocalProgress: (progress: Record<string, { lastWatchedSecond: number; isCompleted: boolean }>) => void;
}

export const usePlayerStore = create<PlayerState>((set) => ({
  activeLessonId: null,
  sidebarOpen: true,
  autoplay: true,
  localProgress: {},

  setActiveLessonId: (id) => set({ activeLessonId: id }),
  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
  setAutoplay: (autoplay) => set({ autoplay }),
  setLocalProgress: (lessonId, data) =>
    set((state) => ({
      localProgress: {
        ...state.localProgress,
        [lessonId]: data,
      },
    })),
  initializeLocalProgress: (progress) => set({ localProgress: progress }),
}));
