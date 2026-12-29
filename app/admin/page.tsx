import { redirect } from "next/navigation";
import { getSessionUser } from "@/lib/auth/session";
import {
  getAllCoursesWithOverrides,
  listLeads,
  listOrders,
  listSupportTickets,
} from "@/lib/store/local-store";
import { AdminConsoleClient } from "@/components/domain/admin-console-client";
import { CalmLinkButton } from "@/components/ui/sanctuary";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const user = await getSessionUser();
  if (!user) {
    redirect("/auth/login?next=/admin");
  }

  if (user.role !== "ADMIN") {
    return (
      <section className="mx-auto max-w-xl px-5 py-24 text-center sm:px-8">
        <h1 className="font-display text-4xl font-medium text-ink">
          Admin Access Required
        </h1>
        <p className="mt-3 text-sm text-ink-muted">
          You are signed in as <strong>{user.email}</strong>. Sign in with{" "}
          <span className="font-mono text-ink">chandrima2091@gmail.com</span> to
          preview the Admin Console.
        </p>
        <div className="mt-6">
          <CalmLinkButton href="/auth/login?next=/admin" variant="secondary">
            Switch Account
          </CalmLinkButton>
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
      <div className="mb-10 border-b border-border pb-6">
        <span className="text-xs font-medium uppercase tracking-[0.2em] text-gold-ink">
          Owner Console
        </span>
        <h1 className="mt-2 font-display text-4xl font-medium text-ink sm:text-5xl">
          Sanctuary Admin
        </h1>
        <p className="mt-1 text-sm text-ink-muted">
          Manage Coming Soon flags, Biology waitlist leads, orders, manual video
          unlock overrides, and priority support tickets.
        </p>
      </div>

      <AdminConsoleClient
        initialCourses={getAllCoursesWithOverrides()}
        initialLeads={listLeads()}
        initialOrders={listOrders()}
        initialTickets={listSupportTickets()}
      />
    </section>
  );
}
