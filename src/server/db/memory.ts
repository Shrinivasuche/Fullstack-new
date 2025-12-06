export type Video = {
  id: string;
  title: string;
  description: string;
  muxPlaybackId: string | null;
  muxAssetId: string | null;
  ownerId: string;
  createdAt: Date;
  visibility: "public" | "private";
};

export type JobStatus = "pending" | "processing" | "completed" | "failed";

export type AiJob = {
  id: string;
  userId: string;
  inputType: "title-from-description" | "description-from-title" | "full-metadata";
  transcript: string;
  status: JobStatus;
  result: null | {
    title: string;
    description: string;
  };
  error: string | null;
  createdAt: Date;
};

const videos: Video[] = [];
const jobs: AiJob[] = [];

export const db = {
  videos,
  jobs
};
