import Link from "next/link";
import { Mail, MessageCircle, Phone } from "lucide-react";
import {
  BRAND,
  FOUNDER,
  HOLISTIC_DISCLAIMER_SHORT,
} from "@/lib/constants";
import { EmpressCrest } from "@/components/ui/sanctuary";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";

export function SanctuaryFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface/70 text-ink">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-3">
              <EmpressCrest />
              <div>
                <p className="font-display text-xl font-semibold text-ink">
                  {BRAND.displayShort}
                </p>
                <p className="text-[10px] uppercase tracking-[0.2em] text-ink-muted">
                  Healing n Lifestyle
                </p>
              </div>
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-ink-muted">
              {BRAND.tagline} Calm spiritual healing, holistic lifestyle
              guidance, and upcoming biology education by {FOUNDER.name}.
            </p>
          </div>

          {/* Sanctuary Links */}
          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-gold-ink">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm text-ink-muted">
              <li><Link href="/about" className="hover:text-ink">About Dr. Chandrima Lodh</Link></li>
              <li><Link href="/courses" className="hover:text-ink">Spiritual Courses (16)</Link></li>
              <li><Link href="/biology" className="hover:text-ink">Biology Classes (Coming Soon)</Link></li>
              <li><Link href="/consultations" className="hover:text-ink">1:1 Consultations</Link></li>
              <li><Link href="/yoga-gallery" className="hover:text-ink">Yoga Photo Gallery</Link></li>
            </ul>
          </div>

          {/* Student & Upcoming */}
          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-gold-ink">
              Sanctuary
            </h3>
            <ul className="space-y-2.5 text-sm text-ink-muted">
              <li><Link href="/dashboard" className="hover:text-ink">Student Portal</Link></li>
              <li><Link href="/dashboard/support" className="hover:text-ink">Payment & Video Support</Link></li>
              <li><Link href="/blog" className="hover:text-ink">Blog (Coming Soon)</Link></li>
              <li><Link href="/shop" className="hover:text-ink">Sacred Store (Coming Soon)</Link></li>
              <li><Link href="/admin" className="hover:text-ink">Admin Console</Link></li>
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-gold-ink">
              Connect
            </h3>
            <ul className="space-y-3 text-sm text-ink-muted">
              <li>
                <a
                  href={buildGeneralWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-ink"
                >
                  <MessageCircle className="h-4 w-4 text-primary" strokeWidth={1.4} />
                  WhatsApp: {BRAND.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={BRAND.phoneHref}
                  className="inline-flex items-center gap-2 hover:text-ink"
                >
                  <Phone className="h-4 w-4 text-primary" strokeWidth={1.4} />
                  Call: {BRAND.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${BRAND.email}`}
                  className="inline-flex items-center gap-2 break-all hover:text-ink"
                >
                  <Mail className="h-4 w-4 text-primary" strokeWidth={1.4} />
                  {BRAND.email}
                </a>
              </li>
              {(BRAND.facebookUrl || BRAND.youtubeUrl) && (
                <li className="flex items-center gap-4 pt-2 text-xs font-medium text-primary">
                  {BRAND.facebookUrl && (
                    <a href={BRAND.facebookUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">
                      Facebook
                    </a>
                  )}
                  {BRAND.youtubeUrl && (
                    <a href={BRAND.youtubeUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">
                      YouTube
                    </a>
                  )}
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* Legal & Calm Disclaimer */}
        <div className="mt-12 border-t border-border pt-6">
          <p className="max-w-4xl text-xs leading-relaxed text-ink-muted">
            <strong className="font-medium text-ink">Holistic Wellness Notice:</strong>{" "}
            {HOLISTIC_DISCLAIMER_SHORT}{" "}
            <Link href="/legal/disclaimer" className="text-primary underline underline-offset-4">
              Read full disclaimer
            </Link>
          </p>

          <div className="mt-6 flex flex-col items-start justify-between gap-4 text-xs text-ink-muted sm:flex-row sm:items-center">
            <p>© {year} {BRAND.name}. All rights reserved.</p>
            <div className="flex flex-wrap gap-5">
              <Link href="/legal/privacy" className="hover:text-ink">Privacy Policy</Link>
              <Link href="/legal/terms" className="hover:text-ink">Terms & Lifetime Validity</Link>
              <Link href="/legal/refund" className="hover:text-ink">Refund Policy</Link>
              <Link href="/legal/disclaimer" className="hover:text-ink">Disclaimer</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
