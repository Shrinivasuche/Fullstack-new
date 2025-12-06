"use client";

import { api } from "@/trpc/react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export function StudioDashboard() {
  const { data: videos } = api.video.listMine.useQuery();

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Studio Dashboard
          </h1>
          <p className="text-sm text-muted-foreground">
            Upload and manage your NewTube content.
          </p>
        </div>
        <Button asChild>
          <Link href="/studio/uploads">Upload video</Link>
        </Button>
      </div>
      <div>
        <h2 className="text-lg font-semibold mb-2">Your recent videos</h2>
        {(!videos || videos.length === 0) && (
          <p className="text-sm text-muted-foreground">
            No videos yet. Start by uploading one.
          </p>
        )}
        <div className="space-y-2">
          {videos?.map((v) => (
            <div
              key={v.id}
              className="flex items-center justify-between rounded-lg border border-border bg-card px-4 py-3 text-sm"
            >
              <div>
                <p className="font-medium">{v.title}</p>
                <p className="text-xs text-muted-foreground">
                  {v.visibility.toUpperCase()} •{" "}
                  {new Date(v.createdAt).toLocaleString()}
                </p>
              </div>
              <Button asChild variant="outline" size="sm">
                <Link href={`/watch/${v.id}`}>View</Link>
              </Button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
