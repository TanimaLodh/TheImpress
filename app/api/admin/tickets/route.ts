import { NextResponse } from "next/server";
import { z } from "zod";
import { getSessionUser } from "@/lib/auth/session";
import { resolveSupportTicket } from "@/lib/store/local-store";

const resolveSchema = z.object({
  ticketId: z.string().min(1),
  resolutionNote: z.string().min(2).max(500),
});

export async function PATCH(req: Request) {
  const user = await getSessionUser();
  if (!user || user.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = await req.json();
  const parsed = resolveSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const updated = resolveSupportTicket(
    parsed.data.ticketId,
    parsed.data.resolutionNote
  );
  if (!updated) {
    return NextResponse.json({ error: "Ticket not found" }, { status: 404 });
  }

  return NextResponse.json({ ok: true, ticket: updated });
}
