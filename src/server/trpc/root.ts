import { router, publicProcedure } from './trpc';
import { studioRouter } from './studio';
import { playerRouter } from './player';

export const appRouter = router({
  healthcheck: publicProcedure.query(() => 'OK'),
  studio: studioRouter,
  player: playerRouter,
});

export type AppRouter = typeof appRouter;

