import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth/session";
import { getOrderById } from "@/lib/store/local-store";
import { generateInvoicePdf } from "@/lib/pdf/invoice";

export async function GET(
  _req: Request,
  context: { params: Promise<{ orderId: string }> }
) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { orderId } = await context.params;
  const order = getOrderById(orderId);
  if (!order) {
    return NextResponse.json({ error: "Order not found" }, { status: 404 });
  }

  if (user.role !== "ADMIN" && order.userEmail !== user.email.toLowerCase()) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  if (order.status !== "PAID" || !order.invoiceNumber) {
    return NextResponse.json(
      { error: "Bill is available once payment is verified." },
      { status: 409 }
    );
  }

  const pdfBytes = await generateInvoicePdf({
    invoiceNumber: order.invoiceNumber,
    orderId: order.orderRef,
    studentName: order.studentName,
    studentEmail: order.userEmail,
    itemTitle: order.itemTitle,
    orderType: order.orderType,
    amountInr: order.amountInr,
    razorpayPaymentId: order.razorpayPaymentId,
    paidAt: order.paidAt || order.createdAt,
  });

  return new NextResponse(Buffer.from(pdfBytes), {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${order.invoiceNumber}.pdf"`,
      "Cache-Control": "no-store",
    },
  });
}
