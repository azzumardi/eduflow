import { z } from 'zod';
import { router, publicProcedure } from './trpc';
import { courses } from '@/lib/dummyData';

// In-memory store for session progress tracking
// Key format: `${userId}:${lessonId}`
const progressDb = new Map<string, { lastWatchedSecond: number; isCompleted: boolean }>();
// Key format: `${userId}:${courseId}`
const enrollmentDb = new Map<string, boolean>();

// Pre-enroll student@demo.com (id: '1') in react-fundamentals for testing
enrollmentDb.set('1:c1', true);

export const playerRouter = router({
  getEnrollment: publicProcedure
    .input(z.object({ courseId: z.string(), userId: z.string() }))
    .query(async ({ input }) => {
      const isEnrolled = enrollmentDb.get(`${input.userId}:${input.courseId}`) || false;
      
      // Get all progress for this course's lessons
      const course = courses.find(c => c.id === input.courseId);
      const progress: Record<string, { lastWatchedSecond: number; isCompleted: boolean }> = {};
      
      if (course?.modules) {
        for (const module of course.modules) {
          for (const lesson of module.lessons) {
            const key = `${input.userId}:${lesson.id}`;
            const saved = progressDb.get(key) || { lastWatchedSecond: 0, isCompleted: false };
            progress[lesson.id] = saved;
          }
        }
      }

      return {
        isEnrolled,
        progress,
      };
    }),

  saveProgress: publicProcedure
    .input(
      z.object({
        userId: z.string(),
        courseId: z.string(),
        lessonId: z.string(),
        lastWatchedSecond: z.number(),
      })
    )
    .mutation(async ({ input }) => {
      const key = `${input.userId}:${input.lessonId}`;
      const existing = progressDb.get(key) || { lastWatchedSecond: 0, isCompleted: false };
      
      progressDb.set(key, {
        ...existing,
        lastWatchedSecond: input.lastWatchedSecond,
      });

      return { success: true };
    }),

  markComplete: publicProcedure
    .input(
      z.object({
        userId: z.string(),
        courseId: z.string(),
        lessonId: z.string(),
      })
    )
    .mutation(async ({ input }) => {
      const key = `${input.userId}:${input.lessonId}`;
      const existing = progressDb.get(key) || { lastWatchedSecond: 0, isCompleted: false };
      
      progressDb.set(key, {
        ...existing,
        isCompleted: true,
      });

      return { success: true };
    }),
    
  enroll: publicProcedure
    .input(z.object({ courseId: z.string(), userId: z.string() }))
    .mutation(async ({ input }) => {
      enrollmentDb.set(`${input.userId}:${input.courseId}`, true);
      return { success: true };
    }),
});
