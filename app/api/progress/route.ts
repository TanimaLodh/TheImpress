import { NextResponse } from "next/server";
import { progressSchema } from "@/lib/validators";
import { getSessionUser } from "@/lib/auth/session";
import {
  hasActiveEntitlement,
  saveProgress,
} from "@/lib/store/local-store";

export async function POST(req: Request) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const parsed = progressSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid progress data" }, { status: 400 });
  }

  if (
    user.role !== "ADMIN" &&
    !hasActiveEntitlement(user.email, parsed.data.courseSlug)
  ) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const saved = saveProgress({
    userEmail: user.email,
    courseSlug: parsed.data.courseSlug,
    moduleId: parsed.data.moduleId,
    watchedPct: parsed.data.watchedPct,
  });

  return NextResponse.json({ ok: true, progress: saved });
}
