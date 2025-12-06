import { router } from "./trpc";
import { videoRouter } from "./routers/video";
import { aiRouter } from "./routers/ai";

export const appRouter = router({
  video: videoRouter,
  ai: aiRouter
});

export type AppRouter = typeof appRouter;
