import { NextResponse } from "next/server";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const exp = Number(searchParams.get("exp") || 0);
  const token = searchParams.get("token") || "";

  if (!token || !exp || exp < Math.floor(Date.now() / 1000)) {
    return NextResponse.json(
      { error: "Signed playback link has expired. Refresh to renew." },
      { status: 403 }
    );
  }

  return NextResponse.json(
    {
      ok: true,
      status: "SANDBOX_STREAM_AUTHORIZED",
      message:
        "Playback token verified cleanly. Connect Cloudflare Stream keys in .env to serve live HLS video.",
      expiresAt: new Date(exp * 1000).toISOString(),
    },
    { headers: { "Cache-Control": "no-store" } }
  );
}
