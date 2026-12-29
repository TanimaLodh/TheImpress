import { NextResponse } from "next/server";
import { courseStatusUpdateSchema } from "@/lib/validators";
import { getSessionUser } from "@/lib/auth/session";
import { updateCourseOverride } from "@/lib/store/local-store";

export async function PATCH(req: Request) {
  const user = await getSessionUser();
  if (!user || user.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = await req.json();
  const parsed = courseStatusUpdateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid update" }, { status: 400 });
  }

  const updated = updateCourseOverride(
    parsed.data.slug,
    parsed.data.status,
    parsed.data.priceInr
  );
  if (!updated) {
    return NextResponse.json({ error: "Course not found" }, { status: 404 });
  }

  return NextResponse.json({ ok: true, course: updated });
}
