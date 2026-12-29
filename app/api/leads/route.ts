import { NextResponse } from "next/server";
import { leadSchema } from "@/lib/validators";
import { addLead } from "@/lib/store/local-store";
import { sendLeadNotificationEmail } from "@/lib/email/resend";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = leadSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid input" },
        { status: 400 }
      );
    }

    // Silently discard honeypot hits
    if (parsed.data.website && parsed.data.website.length > 0) {
      return NextResponse.json({ ok: true, leadId: "received" });
    }

    const lead = addLead({
      type: parsed.data.type,
      name: parsed.data.name,
      phone: parsed.data.phone || undefined,
      email: parsed.data.email || undefined,
      courseOrService: parsed.data.courseOrService,
      preferredSlot: parsed.data.preferredSlot,
      notes: parsed.data.notes,
    });

    sendLeadNotificationEmail({
      type: lead.type,
      name: lead.name,
      email: lead.email,
      phone: lead.phone,
      courseOrService: lead.courseOrService,
      preferredSlot: lead.preferredSlot,
      notes: lead.notes,
    }).catch(() => {});

    return NextResponse.json({ ok: true, leadId: lead.id }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Unable to process your request right now." },
      { status: 500 }
    );
  }
}
