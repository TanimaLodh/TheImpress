import { NextResponse } from "next/server";
import { generateCertificateSchema } from "@/lib/validators";
import { getSessionUser } from "@/lib/auth/session";
import {
  getCourseBySlug,
  hasActiveEntitlement,
  issueOrGetCertificate,
  listCourseProgress,
} from "@/lib/store/local-store";
import { generateCertificatePdf } from "@/lib/pdf/certificate";
import { BRAND } from "@/lib/constants";

export async function POST(req: Request) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const parsed = generateCertificateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const course = getCourseBySlug(parsed.data.courseSlug);
  if (!course) {
    return NextResponse.json({ error: "Course not found" }, { status: 404 });
  }

  if (user.role !== "ADMIN" && !hasActiveEntitlement(user.email, course.slug)) {
    return NextResponse.json(
      { error: "Course must be unlocked before generating a certificate." },
      { status: 403 }
    );
  }

  const progress = listCourseProgress(user.email, course.slug);
  const completedCount = progress.filter((p) => p.completed).length;
  const requiredCount = course.modules.length;
  if (user.role !== "ADMIN" && completedCount < requiredCount) {
    return NextResponse.json(
      {
        error: `Please complete all ${requiredCount} modules (${completedCount}/${requiredCount} done) to unlock your Certificate of Completion.`,
      },
      { status: 409 }
    );
  }

  const cert = issueOrGetCertificate({
    userEmail: user.email,
    courseSlug: course.slug,
    studentName: parsed.data.studentName || user.fullName,
    courseTitle: course.title,
  });

  return NextResponse.json({ ok: true, certificate: cert });
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const code = searchParams.get("code");
  const slug = searchParams.get("slug");
  const user = await getSessionUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!slug && !code) {
    return NextResponse.json({ error: "Missing certificate identifier" }, { status: 400 });
  }

  const course = slug ? getCourseBySlug(slug) : undefined;
  const cert = course
    ? issueOrGetCertificate({
        userEmail: user.email,
        courseSlug: course.slug,
        studentName: user.fullName,
        courseTitle: course.title,
      })
    : undefined;

  if (!cert) {
    return NextResponse.json({ error: "Certificate not found" }, { status: 404 });
  }

  const pdfBytes = await generateCertificatePdf({
    certCode: cert.certCode,
    studentName: cert.studentNameSnapshot,
    courseTitle: cert.courseTitleSnapshot,
    issuedAt: cert.issuedAt,
    verifyBaseUrl: BRAND.siteUrl,
  });

  return new NextResponse(Buffer.from(pdfBytes), {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${cert.certCode}.pdf"`,
      "Cache-Control": "no-store",
    },
  });
}
