import { NextResponse } from "next/server";
import { signedUrlSchema } from "@/lib/validators";
import { getSessionUser } from "@/lib/auth/session";
import {
  getCourseBySlug,
  hasActiveEntitlement,
  listOrders,
} from "@/lib/store/local-store";
import { issueSignedPlaybackUrl } from "@/lib/video/provider";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = signedUrlSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid request" }, { status: 400 });
    }

    const course = getCourseBySlug(parsed.data.courseSlug);
    const mod = course?.modules.find((m) => m.id === parsed.data.moduleId);
    if (!course || !mod) {
      return NextResponse.json({ error: "Module not found" }, { status: 404 });
    }

    if (mod.isFreePreview) {
      const signed = issueSignedPlaybackUrl({
        videoProviderId: null,
        moduleTitle: mod.title,
        ttlSeconds: 1800,
      });
      return NextResponse.json(
        { ok: true, ...signed, isFreePreview: true },
        { headers: { "Cache-Control": "no-store" } }
      );
    }

    const user = await getSessionUser();
    if (!user) {
      return NextResponse.json(
        { error: "Please sign in to watch this lesson.", code: "AUTH_REQUIRED" },
        { status: 401 }
      );
    }

    const entitled =
      user.role === "ADMIN" || hasActiveEntitlement(user.email, course.slug);

    if (!entitled) {
      const recentOrder = listOrders(user.email).find(
        (o) => o.itemRefId === course.slug
      );
      return NextResponse.json(
        {
          error: "Lifetime course enrollment required to unlock this video.",
          code: "ENTITLEMENT_REQUIRED",
          hasRecentOrder: Boolean(recentOrder),
          orderId: recentOrder?.id,
          razorpayPaymentId: recentOrder?.razorpayPaymentId,
        },
        { status: 403 }
      );
    }

    const signed = issueSignedPlaybackUrl({
      moduleTitle: mod.title,
      ttlSeconds: 3600,
    });

    return NextResponse.json(
      { ok: true, ...signed, isFreePreview: false },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch {
    return NextResponse.json(
      { error: "Unable to issue video playback token." },
      { status: 500 }
    );
  }
}
