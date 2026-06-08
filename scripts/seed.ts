/**
 * Seeds the database with menu items + a demo admin user.
 *
 * Run after `npm run db:push`:
 *   npm run db:seed
 *
 * Requires DATABASE_URL and BETTER_AUTH_SECRET in .env.local.
 */
import { config } from "dotenv";
config({ path: ".env.local" });
config({ path: ".env" });

import { db, menus } from "../src/db";
import { seedMenu } from "../src/lib/data";
import { auth } from "../src/lib/auth";

async function seedAdmin() {
  const email = process.env.SEED_ADMIN_EMAIL ?? "admin@warteg.de";
  const password = process.env.SEED_ADMIN_PASSWORD ?? "warteg123";
  const name = "Admin Warteg";

  try {
    await auth.api.signUpEmail({
      body: { email, password, name },
    });
    console.log(`✓ Admin created: ${email}`);
  } catch (e: any) {
    if (e?.message?.toLowerCase().includes("already") || e?.body?.code === "USER_ALREADY_EXISTS") {
      console.log(`• Admin already exists: ${email}`);
    } else {
      console.log("• Admin create skipped:", e?.message ?? e);
    }
  }
}

async function seedMenus() {
  const existing = await db.select().from(menus);
  if (existing.length > 0) {
    console.log(`• Menus already seeded (${existing.length} rows). Skipping.`);
    return;
  }
  await db.insert(menus).values(
    seedMenu.map((m) => ({
      name: m.name.id,
      nameTranslations: { id: m.name.id, de: m.name.de, en: m.name.en },
      description: m.description.id,
      descriptionTranslations: { id: m.description.id, de: m.description.de, en: m.description.en },
      price: m.price.toFixed(2),
      imageUrl: m.image,
      isAvailable: m.available,
      isFeatured: m.featured,
      category: m.category,
    }))
  );
  console.log(`✓ Inserted ${seedMenu.length} menu items.`);
}

async function main() {
  console.log("→ Seeding Warteg Aachen DB …");
  await seedMenus();
  await seedAdmin();
  console.log("Done.");
  process.exit(0);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
