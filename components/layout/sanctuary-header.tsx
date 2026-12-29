"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { BRAND } from "@/lib/constants";
import { EmpressCrest } from "@/components/ui/sanctuary";
import { cn } from "@/lib/utils";
import { CALM_EASE } from "@/lib/motion";

const NAV_LINKS = [
  { href: "/about", label: "About" },
  { href: "/courses", label: "Courses" },
  { href: "/biology", label: "Biology" },
  { href: "/consultations", label: "Consultations" },
  { href: "/yoga-gallery", label: "Yoga Gallery" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export function SanctuaryHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        scrolled
          ? "border-b border-border/80 bg-canvas/88 backdrop-blur-md"
          : "border-b border-transparent bg-canvas/70 backdrop-blur-sm"
      )}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link
          href="/"
          className="group flex items-center gap-3 focus-visible:outline-none"
        >
          <EmpressCrest className="transition-transform duration-500 group-hover:rotate-3" />
          <div className="flex flex-col leading-tight">
            <span className="font-display text-xl font-semibold tracking-tight text-ink sm:text-[1.35rem]">
              {BRAND.displayShort}
            </span>
            <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-ink-muted">
              Healing n Lifestyle
            </span>
          </div>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 lg:flex"
        >
          {NAV_LINKS.map((link) => {
            const active =
              pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative py-1 text-sm transition-colors duration-200",
                  active
                    ? "font-medium text-primary-hover"
                    : "text-ink-muted hover:text-ink"
                )}
              >
                {link.label}
                {active && (
                  <motion.span
                    layoutId="nav-underline"
                    transition={{ duration: 0.35, ease: CALM_EASE }}
                    className="absolute inset-x-0 -bottom-0.5 h-px bg-gold"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/dashboard"
            className="rounded-full px-4 py-2 text-xs font-medium tracking-wide text-ink-muted transition-colors hover:bg-surface hover:text-ink"
          >
            Student Portal
          </Link>
          <Link
            href="/consultations"
            className="rounded-full bg-primary px-5 py-2.5 text-xs font-medium tracking-wide text-canvas transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary-hover"
          >
            Book Session
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-ink lg:hidden"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" strokeWidth={1.4} />
          ) : (
            <Menu className="h-5 w-5" strokeWidth={1.4} />
          )}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: CALM_EASE }}
            aria-label="Mobile navigation"
            className="border-b border-border bg-canvas px-6 pb-6 pt-3 lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "rounded-xl px-4 py-3 text-sm transition-colors",
                    pathname === link.href
                      ? "bg-surface-sage font-medium text-primary-hover"
                      : "text-ink hover:bg-surface"
                  )}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/shop"
                className="rounded-xl px-4 py-3 text-sm text-ink hover:bg-surface"
              >
                Sacred Store (Coming Soon)
              </Link>
              <Link
                href="/dashboard"
                className="rounded-xl px-4 py-3 text-sm text-ink hover:bg-surface"
              >
                Student Portal
              </Link>
              <Link
                href="/admin"
                className="rounded-xl px-4 py-3 text-sm text-ink-muted hover:bg-surface"
              >
                Admin Console
              </Link>
            </div>
            <Link
              href="/consultations"
              className="mt-4 flex w-full items-center justify-center rounded-full bg-primary px-5 py-3 text-sm font-medium text-canvas"
            >
              Book Consultation
            </Link>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
