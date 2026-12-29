import type { Metadata } from "next";
import { LoginForm } from "@/components/domain/login-form";

export const metadata: Metadata = {
  title: "Student Portal Login",
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const sp = await searchParams;
  const next = sp.next && sp.next.startsWith("/") ? sp.next : "/dashboard";

  return (
    <section className="mx-auto max-w-md px-5 py-20 sm:px-8">
      <LoginForm redirectTo={next} />
    </section>
  );
}
