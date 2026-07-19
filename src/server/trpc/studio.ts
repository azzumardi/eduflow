import { z } from 'zod';
import { router, publicProcedure } from './trpc';

const lessonSchema = z.object({
  id: z.string(),
  title: z.string(),
  type: z.enum(['video', 'text', 'quiz']),
  content: z.string(),
  videoUrl: z.string().optional(),
  videoStatus: z.enum(['idle', 'uploading', 'processing', 'ready']).optional(),
});

const moduleSchema = z.object({
  id: z.string(),
  title: z.string(),
  status: z.enum(['draft', 'published']),
  lessons: z.array(lessonSchema),
});

export const studioRouter = router({
  saveCourse: publicProcedure
    .input(
      z.object({
        courseId: z.string().optional(),
        title: z.string().min(1, 'Judul course wajib diisi'),
        modules: z.array(moduleSchema),
      })
    )
    .mutation(async ({ input }) => {
      // TODO: Replace with Prisma/DB persistence
      console.log('Saving course:', input.title, '- modules:', input.modules.length);
      return {
        success: true,
        courseId: input.courseId ?? `course_${Date.now()}`,
        message: 'Course saved successfully',
      };
    }),

  uploadVideo: publicProcedure
    .input(
      z.object({
        lessonId: z.string(),
        fileName: z.string(),
        fileSize: z.number(),
        fileType: z.string(),
      })
    )
    .mutation(async ({ input }) => {
      // TODO: Generate presigned URL from Bunny Stream
      console.log('Upload request for:', input.fileName);
      return {
        uploadUrl: 'https://example.com/upload', // placeholder
        videoId: `vid_${Date.now()}`,
      };
    }),

  publishCourse: publicProcedure
    .input(z.object({ courseId: z.string() }))
    .mutation(async ({ input }) => {
      console.log('Publishing course:', input.courseId);
      return { success: true };
    }),
});
