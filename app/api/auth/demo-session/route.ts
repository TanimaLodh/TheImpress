import { NextResponse } from "next/server";
import { z } from "zod";
import {
  createDemoSessionValue,
  DEMO_SESSION_COOKIE_NAME,
} from "@/lib/auth/session";
import { isAdminEmail, isSandboxAllowed } from "@/lib/env";

const loginSchema = z.object({
  email: z.string().trim().email(),
  fullName: z.string().trim().min(2).max(120),
});

export async function POST(req: Request) {
  if (!isSandboxAllowed()) {
    return NextResponse.json(
      { error: "Sandbox authentication is disabled in production." },
      { status: 403 }
    );
  }

  try {
    const body = await req.json();
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please enter a valid name and email." },
        { status: 400 }
      );
    }

    const email = parsed.data.email.toLowerCase();
    const user = {
      email,
      fullName: parsed.data.fullName,
      role: isAdminEmail(email) ? ("ADMIN" as const) : ("STUDENT" as const),
    };

    const res = NextResponse.json({ ok: true, user });
    res.cookies.set(DEMO_SESSION_COOKIE_NAME, createDemoSessionValue(user), {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    return res;
  } catch {
    return NextResponse.json({ error: "Login failed" }, { status: 500 });
  }
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.delete(DEMO_SESSION_COOKIE_NAME);
  return res;
}
