import { z } from "zod";
import { router, protectedProcedure } from "../trpc";
import { db } from "../../db/memory";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

async function generateMetadata(transcript: string) {
  if (!process.env.OPENAI_API_KEY) {
    return {
      title: "Untitled video",
      description: "AI description is disabled because OPENAI_API_KEY is not set."
    };
  }

  const prompt = `You are helping generate YouTube video metadata.
Transcript:
${transcript}

Return a short engaging title (max 70 chars) and a 2-3 sentence description.`;

  const completion = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [{ role: "user", content: prompt }],
    temperature: 0.7
  });

  const text = completion.choices[0].message.content ?? "";
  const [titleLine, ...rest] = text.split("\n").filter(Boolean);
  const title = titleLine.replace(/^Title[:\-]*/i, "").trim().slice(0, 70);
  const description = rest.join("\n").trim() || "AI generated description.";

  return { title, description };
}

export const aiRouter = router({
  createJob: protectedProcedure
    .input(
      z.object({
        transcript: z.string().min(10),
        inputType: z
          .enum(["title-from-description", "description-from-title", "full-metadata"])
          .default("full-metadata")
      })
    )
    .mutation(async ({ ctx, input }) => {
      const id = `job_${Date.now()}_${Math.random().toString(16).slice(2)}`;
      const job = {
        id,
        userId: ctx.userId!,
        inputType: input.inputType,
        transcript: input.transcript,
        status: "pending" as const,
        result: null,
        error: null,
        createdAt: new Date()
      };
      db.jobs.push(job);

      // "Background job" – for demo we process immediately
      job.status = "processing";
      try {
        const meta = await generateMetadata(input.transcript);
        job.result = meta;
        job.status = "completed";
      } catch (e: any) {
        job.status = "failed";
        job.error = e?.message ?? "Unknown error";
      }

      return job;
    }),

  getJob: protectedProcedure
    .input(z.object({ id: z.string() }))
    .query(({ ctx, input }) => {
      const job = db.jobs.find((j) => j.id === input.id && j.userId === ctx.userId);
      if (!job) throw new Error("Job not found");
      return job;
    })
});
