import { api } from "@/trpc/react";
import Link from "next/link";

export default function Page() {
  const { data } = api.video.listPublic.useQuery();

  return (
    <div className="p-6 space-y-4">
      <h1 className="text-2xl font-semibold tracking-tight">Home feed</h1>
      {(!data || data.length === 0) && (
        <p className="text-sm text-muted-foreground">
          No public videos yet. Sign in and upload from the Studio.
        </p>
      )}
      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {data?.map((video) => (
          <Link
            key={video.id}
            href={`/watch/${video.id}`}
            className="group rounded-xl border border-border bg-card p-3 hover:shadow-sm"
          >
            <div className="aspect-video rounded-lg bg-muted mb-2 flex items-center justify-center text-xs text-muted-foreground">
              {video.muxPlaybackId ? "Preview" : "No thumbnail"}
            </div>
            <div className="space-y-1">
              <h2 className="line-clamp-2 text-sm font-semibold group-hover:underline">
                {video.title}
              </h2>
              <p className="line-clamp-2 text-xs text-muted-foreground">
                {video.description}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
