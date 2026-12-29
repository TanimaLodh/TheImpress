import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";
import {
  BIOLOGY_COURSE_SEED,
  BRAND,
  COURSES_CATALOG,
} from "../constants";

async function seed() {
  const url = process.env.DATABASE_URL;
  if (!url) {
    console.log("DATABASE_URL not set — skipping live DB seed (local preview uses lib/constants.ts).");
    return;
  }

  const client = postgres(url, { prepare: false });
  const db = drizzle(client, { schema });

  const allCourses = [...COURSES_CATALOG, BIOLOGY_COURSE_SEED];

  for (const c of allCourses) {
    await db
      .insert(schema.courses)
      .values({
        slug: c.slug,
        title: c.title,
        category: c.category,
        shortDesc: c.shortDesc,
        fullDesc: c.fullDesc,
        status: c.status,
        isBiology: c.isBiology,
        validityType: c.validityType,
        priceInr: c.priceInr,
        demoAvailable: c.demoAvailable,
        sortOrder: c.sortOrder,
      })
      .onConflictDoNothing({ target: schema.courses.slug });
  }

  await db
    .insert(schema.siteSettings)
    .values({
      key: "brand",
      valueJson: {
        name: BRAND.name,
        tagline: BRAND.tagline,
        phone: BRAND.phoneDisplay,
        email: BRAND.email,
        facebookUrl: BRAND.facebookUrl,
        youtubeUrl: BRAND.youtubeUrl,
        blogEnabled: false,
        shopEnabled: false,
      },
    })
    .onConflictDoNothing({ target: schema.siteSettings.key });

  console.log(`Seeded ${allCourses.length} courses and brand site_settings idempotently.`);
  await client.end();
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
