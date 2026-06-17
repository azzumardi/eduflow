import { router, publicProcedure } from './trpc';

export const appRouter = router({
  healthcheck: publicProcedure.query(() => 'OK'),
});

export type AppRouter = typeof appRouter;
