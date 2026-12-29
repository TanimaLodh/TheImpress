import type { Metadata } from "next";
import { MotionConfig } from "framer-motion";
import { BRAND, FOUNDER } from "@/lib/constants";
import { SanctuaryHeader } from "@/components/layout/sanctuary-header";
import { SanctuaryFooter } from "@/components/layout/sanctuary-footer";
import { CalmOrbButton } from "@/components/motion/calm-primitives";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(BRAND.siteUrl),
  title: {
    default: `${BRAND.name} | ${FOUNDER.name}`,
    template: `%s | ${BRAND.name}`,
  },
  description:
    "A calm, science-grounded spiritual healing, holistic lifestyle, and upcoming biology education sanctuary founded by Dr. Chandrima Lodh (MSc Human Physiology, BEd, PhD).",
  openGraph: {
    title: `${BRAND.name} | ${FOUNDER.name}`,
    description:
      "Calm spiritual healing, Reiki, Lama Fera, Angel Therapy, Numerology, Tarot, Rune Reading, Yoga, and upcoming Biology classes by Dr. Chandrima Lodh.",
    type: "website",
    locale: "en_IN",
    siteName: BRAND.name,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=JetBrains+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-canvas font-sans text-ink antialiased">
        <MotionConfig reducedMotion="user">
          <div className="flex min-h-screen flex-col">
            <SanctuaryHeader />
            <main className="flex-1">{children}</main>
            <SanctuaryFooter />
          </div>
          <CalmOrbButton />
        </MotionConfig>
      </body>
    </html>
  );
}
