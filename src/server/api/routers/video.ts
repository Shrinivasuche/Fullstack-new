import { z } from "zod";
import { router, publicProcedure, protectedProcedure } from "../trpc";
import { db } from "../../db/memory";

export const videoRouter = router({
  listPublic: publicProcedure.query(() => {
    return db.videos
      .filter((v) => v.visibility === "public")
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }),

  listMine: protectedProcedure.query(({ ctx }) => {
    return db.videos
      .filter((v) => v.ownerId === ctx.userId)
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }),

  createPlaceholder: protectedProcedure
    .input(
      z.object({
        title: z.string().min(1),
        description: z.string().optional(),
        visibility: z.enum(["public", "private"]).default("private")
      })
    )
    .mutation(({ ctx, input }) => {
      const id = `vid_${Date.now()}_${Math.random().toString(16).slice(2)}`;
      const video = {
        id,
        title: input.title,
        description: input.description ?? "",
        ownerId: ctx.userId!,
        muxPlaybackId: null,
        muxAssetId: null,
        createdAt: new Date(),
        visibility: input.visibility
      };
      db.videos.push(video);
      return video;
    }),

  attachMuxAsset: protectedProcedure
    .input(
      z.object({
        videoId: z.string(),
        muxAssetId: z.string(),
        muxPlaybackId: z.string()
      })
    )
    .mutation(({ ctx, input }) => {
      const video = db.videos.find(
        (v) => v.id === input.videoId && v.ownerId === ctx.userId
      );
      if (!video) throw new Error("Video not found");
      video.muxAssetId = input.muxAssetId;
      video.muxPlaybackId = input.muxPlaybackId;
      return video;
    })
});
