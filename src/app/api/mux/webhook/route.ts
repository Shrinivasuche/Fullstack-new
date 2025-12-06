import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  console.log("Received Mux webhook", body);
  // In a real app, lookup asset.id and update the corresponding video with playback_id
  return new NextResponse("ok");
}
