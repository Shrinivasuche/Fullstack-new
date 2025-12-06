"use client";

import { FormEvent, useState } from "react";
import { Button } from "@/components/ui/button";
import { api } from "@/trpc/react";

type MuxUploadResponse = {
  id: string;
  url: string;
};

export function StudioUploadForm() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [transcript, setTranscript] = useState("");
  const [status, setStatus] = useState<string | null>(null);
  const [uploadUrl, setUploadUrl] = useState<string | null>(null);

  const utils = api.useUtils();
  const createVideo = api.video.createPlaceholder.useMutation();
  const createJob = api.ai.createJob.useMutation();

  async function handleCreate(e: FormEvent) {
    e.preventDefault();
    setStatus("Creating video + mux upload...");
    try {
      const video = await createVideo.mutateAsync({
        title,
        description,
        visibility: "public"
      });

      const res = await fetch("/api/mux/upload", {
        method: "POST"
      });
      if (!res.ok) {
        throw new Error("Mux upload route failed");
      }
      const mux: MuxUploadResponse = await res.json();
      setUploadUrl(mux.url);

      setStatus(
        "Video placeholder created. Use the upload URL to send your file (via CLI / Postman) for now."
      );

      if (transcript.trim().length > 10) {
        const job = await createJob.mutateAsync({
          transcript,
          inputType: "full-metadata"
        });
        setStatus((s) => (s ? s + "\n" : "") + `AI job created: ${job.id}`);
      }

      await utils.video.listMine.invalidate();
      await utils.video.listPublic.invalidate();
    } catch (e: any) {
      setStatus(e?.message ?? "Something went wrong");
    }
  }

  return (
    <div className="p-6 max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Upload</h1>
        <p className="text-sm text-muted-foreground">
          This simplified version creates a video record and a Mux direct upload URL.
          Use AI to help with title & description from your transcript.
        </p>
      </div>

      <form className="space-y-4" onSubmit={handleCreate}>
        <div className="space-y-1">
          <label className="text-sm font-medium">Title</label>
          <input
            className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>
        <div className="space-y-1">
          <label className="text-sm font-medium">Description</label>
          <textarea
            className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring min-h-[80px]"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>
        <div className="space-y-1">
          <label className="text-sm font-medium">Transcript (optional)</label>
          <textarea
            className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring min-h-[120px]"
            value={transcript}
            onChange={(e) => setTranscript(e.target.value)}
            placeholder="Paste your transcript here to generate AI title & description."
          />
        </div>
        <Button type="submit">Create video & get upload URL</Button>
      </form>

      {uploadUrl && (
        <div className="space-y-1 rounded-md border border-dashed border-border bg-muted/40 p-3 text-xs">
          <p className="font-medium">Mux direct upload URL</p>
          <p className="break-all">{uploadUrl}</p>
          <p className="text-muted-foreground">
            Use this URL with an HTTP client or Mux SDK to upload your video file.
          </p>
        </div>
      )}

      {status && (
        <pre className="whitespace-pre-wrap rounded-md bg-muted p-3 text-xs">
          {status}
        </pre>
      )}
    </div>
  );
}
