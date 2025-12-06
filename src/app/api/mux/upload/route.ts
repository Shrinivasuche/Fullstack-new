import { NextResponse } from "next/server";
import Mux from "@mux/mux-node";
import { auth } from "@clerk/nextjs/server";

export async function POST() {
  const { userId } = auth();
  if (!userId) {
    return new NextResponse("Unauthorized", { status: 401 });
  }

  if (!process.env.MUX_TOKEN_ID || !process.env.MUX_TOKEN_SECRET) {
    return NextResponse.json(
      { error: "Mux is not configured (missing env vars)" },
      { status: 500 }
    );
  }

  const mux = new Mux({
    tokenId: process.env.MUX_TOKEN_ID,
    tokenSecret: process.env.MUX_TOKEN_SECRET
  });

  const upload = await mux.video.uploads.create({
    new_asset_settings: {
      playback_policy: ["public"]
    },
    cors_origin: "*"
  });

  return NextResponse.json({
    id: upload.id,
    url: upload.url
  });
}
