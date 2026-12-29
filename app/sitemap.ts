import type { MetadataRoute } from "next";
import { BRAND, COURSES_CATALOG } from "@/lib/constants";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = BRAND.siteUrl.replace(/\/$/, "");
  const now = new Date();

  const staticRoutes = [
    "",
    "/about",
    "/courses",
    "/biology",
    "/consultations",
    "/yoga-gallery",
    "/blog",
    "/shop",
    "/contact",
    "/legal/privacy",
    "/legal/terms",
    "/legal/refund",
    "/legal/disclaimer",
  ].map((route) => ({
    url: `${base}${route}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.75,
  }));

  const courseRoutes = COURSES_CATALOG.map((course) => ({
    url: `${base}/courses/${course.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  return [...staticRoutes, ...courseRoutes];
}
