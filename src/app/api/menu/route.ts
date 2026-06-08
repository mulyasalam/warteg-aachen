import { db } from "@/db";
import { menus } from "@/db/schema";
import { asc } from "drizzle-orm";
import { badRequest, ok, serverError, unauthorized } from "@/lib/api";
import { requireAdmin } from "@/lib/auth-server";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const rows = await db.select().from(menus).orderBy(asc(menus.createdAt));
    return ok(rows);
  } catch (err) {
    console.error(err);
    return serverError();
  }
}

type Incoming = {
  name?: string;
  nameTranslations?: { id?: string; de?: string; en?: string };
  description?: string;
  descriptionTranslations?: { id?: string; de?: string; en?: string };
  price?: number | string;
  imageUrl?: string;
  category?: string;
  isAvailable?: boolean;
  isFeatured?: boolean;
};

const CATEGORIES = ["rice", "noodle", "side", "drink"];

export async function POST(req: Request) {
  const session = await requireAdmin();
  if (!session) return unauthorized();
  try {
    const body = (await req.json()) as Incoming;

    const nameTranslations = body.nameTranslations ?? {};
    const baseName = body.name?.trim() || nameTranslations.id || nameTranslations.de || nameTranslations.en;
    if (!baseName) return badRequest("name is required (in at least one language)");
    if (!body.category || !CATEGORIES.includes(body.category)) return badRequest("invalid category");
    const priceNum = Number(body.price);
    if (!Number.isFinite(priceNum) || priceNum < 0) return badRequest("price must be a positive number");

    const [created] = await db
      .insert(menus)
      .values({
        name: baseName,
        nameTranslations: {
          id: nameTranslations.id ?? baseName,
          de: nameTranslations.de ?? baseName,
          en: nameTranslations.en ?? baseName,
        },
        description: body.description ?? body.descriptionTranslations?.id ?? "",
        descriptionTranslations: body.descriptionTranslations ?? null,
        price: priceNum.toFixed(2),
        imageUrl: body.imageUrl?.trim() || null,
        category: body.category,
        isAvailable: body.isAvailable ?? true,
        isFeatured: body.isFeatured ?? false,
      })
      .returning();

    return ok(created, { status: 201 });
  } catch (err) {
    console.error(err);
    return serverError();
  }
}
