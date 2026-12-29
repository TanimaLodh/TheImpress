import type { ComponentPropsWithoutRef, ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function EmpressCrest({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 44 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("h-9 w-9", className)}
      aria-hidden="true"
    >
      <circle cx="22" cy="22" r="20" stroke="#B9975B" strokeWidth="1" strokeOpacity="0.65" />
      <circle cx="22" cy="22" r="15.5" stroke="#5F7A6D" strokeWidth="0.75" strokeOpacity="0.45" />
      {/* Gentle crescent moon & lotus leaf */}
      <path
        d="M25.5 13.5C20.5 14 17 18.2 17 22.8C17 27.6 20.8 31.4 25.8 31.4C27.2 31.4 28.5 31.1 29.6 30.5C26.5 30.1 23.4 27.2 23.4 22.8C23.4 18.6 26.2 15.2 29.2 14.3C28 13.7 26.8 13.4 25.5 13.5Z"
        stroke="#5F7A6D"
        strokeWidth="1.2"
        strokeLinejoin="round"
        fill="#EBF0EC"
        fillOpacity="0.65"
      />
      <circle cx="27.5" cy="18.5" r="1.2" fill="#B9975B" />
    </svg>
  );
}

export function StatusPill({
  status,
  className,
}: {
  status: "COMING_SOON" | "DEMO_OPEN" | "PUBLISHED" | "ARCHIVED" | "LIFETIME" | "ACTIVE" | "PENDING" | "PAID" | "OPEN" | "RESOLVED" | "VALID";
  className?: string;
}) {
  const styles: Record<string, string> = {
    COMING_SOON: "border-pending-border bg-pending-bg text-pending-ink",
    DEMO_OPEN: "border-info-border bg-info-bg text-info-ink",
    PUBLISHED: "border-success-border bg-success-bg text-success-ink",
    ARCHIVED: "border-border bg-surface text-ink-muted",
    LIFETIME: "border-gold/40 bg-gold-tint text-gold-ink",
    ACTIVE: "border-success-border bg-success-bg text-success-ink",
    PAID: "border-success-border bg-success-bg text-success-ink",
    VALID: "border-success-border bg-success-bg text-success-ink",
    PENDING: "border-pending-border bg-pending-bg text-pending-ink",
    OPEN: "border-alert-border bg-alert-bg text-alert-ink",
    RESOLVED: "border-success-border bg-success-bg text-success-ink",
  };
  const labels: Record<string, string> = {
    COMING_SOON: "Coming Soon",
    DEMO_OPEN: "Demo Open",
    PUBLISHED: "Enrolling Now",
    ARCHIVED: "Archived",
    LIFETIME: "Lifetime Validity",
    ACTIVE: "Unlocked",
    PAID: "Paid",
    VALID: "Verified",
    PENDING: "Pending Verification",
    OPEN: "Open",
    RESOLVED: "Resolved",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-0.5 text-xs font-medium tracking-wide",
        styles[status] || "border-border bg-surface text-ink-muted",
        className
      )}
    >
      {status === "COMING_SOON" && (
        <span className="animate-moon-pulse h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />
      )}
      {labels[status] || status}
    </span>
  );
}

const buttonBase =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium tracking-wide transition-all duration-300 ease-out hover:-translate-y-0.5 disabled:pointer-events-none disabled:opacity-55";

const buttonVariants = {
  primary:
    "bg-primary text-canvas hover:bg-primary-hover shadow-[0_8px_22px_-12px_rgba(38,50,45,0.45)]",
  secondary:
    "border border-border bg-canvas text-ink hover:border-primary/50 hover:bg-surface",
  ghost: "text-primary hover:bg-surface-sage hover:text-primary-hover px-4 py-2",
  gold: "border border-gold/60 bg-gold-tint text-gold-ink hover:border-gold hover:bg-surface",
};

export function CalmButton({
  variant = "primary",
  className,
  children,
  ...props
}: ComponentPropsWithoutRef<"button"> & {
  variant?: keyof typeof buttonVariants;
  children: ReactNode;
}) {
  return (
    <button
      className={cn(buttonBase, buttonVariants[variant], className)}
      {...props}
    >
      {children}
    </button>
  );
}

export function CalmLinkButton({
  href,
  variant = "primary",
  className,
  children,
  external = false,
}: {
  href: string;
  variant?: keyof typeof buttonVariants;
  className?: string;
  children: ReactNode;
  external?: boolean;
}) {
  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(buttonBase, buttonVariants[variant], className)}
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cn(buttonBase, buttonVariants[variant], className)}>
      {children}
    </Link>
  );
}
