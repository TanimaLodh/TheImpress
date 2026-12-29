import crypto from "node:crypto";
import { cookies } from "next/headers";
import { isAdminEmail, isSandboxAllowed } from "@/lib/env";

export interface SessionUser {
  email: string;
  fullName: string;
  role: "STUDENT" | "ADMIN";
}

const DEMO_COOKIE = "ehl_demo_session";

function signDemoPayload(payload: string): string {
  const secret = process.env.SESSION_SECRET || "ehl-local-sandbox-key-change-me";
  return crypto.createHmac("sha256", secret).update(payload).digest("hex");
}

export function createDemoSessionValue(user: SessionUser): string {
  const encoded = Buffer.from(JSON.stringify(user), "utf8").toString("base64url");
  const sig = signDemoPayload(encoded);
  return `${encoded}.${sig}`;
}

export function parseDemoSessionValue(raw?: string): SessionUser | null {
  if (!raw) return null;
  const parts = raw.split(".");
  if (parts.length !== 2) return null;
  const [encoded, sig] = parts;
  if (!encoded || !sig) return null;

  const expected = signDemoPayload(encoded);
  const sigBuf = Buffer.from(sig, "utf8");
  const expBuf = Buffer.from(expected, "utf8");
  if (sigBuf.length !== expBuf.length) return null;
  if (!crypto.timingSafeEqual(sigBuf, expBuf)) return null;

  try {
    return JSON.parse(
      Buffer.from(encoded, "base64url").toString("utf8")
    ) as SessionUser;
  } catch {
    return null;
  }
}

export async function getSessionUser(): Promise<SessionUser | null> {
  const cookieStore = await cookies();

  // Local preview sandbox session (disabled in production unless explicitly allowed)
  if (isSandboxAllowed()) {
    const raw = cookieStore.get(DEMO_COOKIE)?.value;
    const demoUser = parseDemoSessionValue(raw);
    if (demoUser) {
      return {
        ...demoUser,
        role: isAdminEmail(demoUser.email) ? "ADMIN" : demoUser.role,
      };
    }
  }

  // Supabase SSR auth when configured
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (url && anon) {
    try {
      const { createServerClient } = await import("@supabase/ssr");
      const supabase = createServerClient(url, anon, {
        cookies: {
          getAll: () => cookieStore.getAll(),
          setAll: () => {},
        },
      });
      const { data } = await supabase.auth.getUser();
      if (data.user?.email) {
        const email = data.user.email;
        return {
          email,
          fullName:
            (data.user.user_metadata?.full_name as string | undefined) ||
            email.split("@")[0] ||
            "Student",
          role: isAdminEmail(email) ? "ADMIN" : "STUDENT",
        };
      }
    } catch {
      return null;
    }
  }

  return null;
}

export const DEMO_SESSION_COOKIE_NAME = DEMO_COOKIE;
