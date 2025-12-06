import { notFound } from "next/navigation";
import { db } from "@/server/db/memory";

export default function WatchPage({ params }: { params: { id: string } }) {
  const video = db.videos.find((v) => v.id === params.id && v.visibility === "public");
  if (!video) {
    notFound();
  }

  return (
    <div className="p-4 md:p-8 space-y-4">
      <div className="aspect-video w-full bg-black rounded-xl overflow-hidden flex items-center justify-center">
        {video.muxPlaybackId ? (
          <video
            controls
            className="w-full h-full"
            src={`https://stream.mux.com/${video.muxPlaybackId}.m3u8`}
          />
        ) : (
          <p className="text-sm text-muted-foreground">Video is processing...</p>
        )}
      </div>
      <div>
        <h1 className="text-xl font-semibold mb-2">{video.title}</h1>
        <p className="text-sm text-muted-foreground whitespace-pre-line">
          {video.description}
        </p>
      </div>
    </div>
  );
}
