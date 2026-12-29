import { NextResponse } from "next/server";
import { createOrderSchema } from "@/lib/validators";
import { createPaymentOrder } from "@/lib/payments/razorpay";
import {
  createLocalOrder,
  getCourseBySlug,
} from "@/lib/store/local-store";
import { getSessionUser } from "@/lib/auth/session";
import { isSandboxAllowed } from "@/lib/env";

export async function POST(req: Request) {
  try {
    const user = await getSessionUser();
    const body = await req.json();
    const parsed = createOrderSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid order details" },
        { status: 400 }
      );
    }

    const { orderType, itemRefId } = parsed.data;
    if (orderType === "COURSE") {
      if (!user) {
        return NextResponse.json(
          { error: "Please sign in to enroll in a course." },
          { status: 401 }
        );
      }

      const course = getCourseBySlug(itemRefId);
      if (!course) {
        return NextResponse.json(
          { error: "Course not found." },
          { status: 404 }
        );
      }

      // Authoritative server-side price lookup (never trust client amount)
      const authoritativePrice =
        course.priceInr ?? (isSandboxAllowed() ? 1499 : null);
      if (authoritativePrice === null || authoritativePrice <= 0) {
        return NextResponse.json(
          {
            error:
              "This course is currently Coming Soon while pricing is finalized. Please join the waitlist.",
          },
          { status: 409 }
        );
      }

      const rzp = await createPaymentOrder({
        amountInr: authoritativePrice,
        receipt: `ehl_${course.slug.slice(0, 18)}_${Date.now()}`,
        notes: {
          courseSlug: course.slug,
          userEmail: user.email,
        },
      });

      const order = createLocalOrder({
        userEmail: user.email,
        studentName: user.fullName,
        orderType: "COURSE",
        itemRefId: course.slug,
        itemTitle: course.title,
        amountInr: authoritativePrice,
        razorpayOrderId: rzp.id,
      });

      return NextResponse.json({
        ok: true,
        order,
        razorpayOrderId: rzp.id,
        amountPaise: rzp.amount,
        currency: rzp.currency,
        mode: rzp.mode,
        keyId: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || null,
      });
    }

    return NextResponse.json(
      { error: "Online payment for this order type is coming soon." },
      { status: 409 }
    );
  } catch {
    return NextResponse.json(
      { error: "Unable to initialize order right now." },
      { status: 500 }
    );
  }
}
