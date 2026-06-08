import { db } from "@/db";
import { menus, orderItems } from "@/db/schema";
import { eq } from "drizzle-orm";
import { badRequest, notFound, ok, serverError, unauthorized } from "@/lib/api";
import { requireAdmin } from "@/lib/auth-server";

const CATEGORIES = ["rice", "noodle", "side", "drink"];

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  const session = await requireAdmin();
  if (!session) return unauthorized();
  try {
    const body = await req.json();
    const allowed: Record<string, unknown> = {};

    if (typeof body.isAvailable === "boolean") allowed.isAvailable = body.isAvailable;
    if (typeof body.isFeatured === "boolean") allowed.isFeatured = body.isFeatured;
    if (typeof body.name === "string" && body.name.trim()) allowed.name = body.name.trim();
    if (typeof body.description === "string") allowed.description = body.description;
    if (body.nameTranslations && typeof body.nameTranslations === "object") {
      allowed.nameTranslations = body.nameTranslations;
    }
    if (body.descriptionTranslations && typeof body.descriptionTranslations === "object") {
      allowed.descriptionTranslations = body.descriptionTranslations;
    }
    if (body.price !== undefined) {
      const n = Number(body.price);
      if (!Number.isFinite(n) || n < 0) return badRequest("price must be a positive number");
      allowed.price = n.toFixed(2);
    }
    if (typeof body.category === "string") {
      if (!CATEGORIES.includes(body.category)) return badRequest("invalid category");
      allowed.category = body.category;
    }
    if (typeof body.imageUrl === "string") {
      allowed.imageUrl = body.imageUrl.trim() || null;
    }

    if (Object.keys(allowed).length === 0) return badRequest("No allowed fields provided");

    const [updated] = await db.update(menus).set(allowed).where(eq(menus.id, params.id)).returning();
    if (!updated) return notFound("Menu item not found");
    return ok(updated);
  } catch (err) {
    console.error(err);
    return serverError();
  }
}

export async function DELETE(_req: Request, { params }: { params: { id: string } }) {
  const session = await requireAdmin();
  if (!session) return unauthorized();
  try {
    // Refuse hard-delete if any past order references this menu (would break receipts).
    const [ref] = await db.select({ id: orderItems.id }).from(orderItems).where(eq(orderItems.menuId, params.id)).limit(1);
    if (ref) {
      return badRequest(
        "This dish has past orders and cannot be deleted. Mark it as unavailable instead."
      );
    }
    const [deleted] = await db.delete(menus).where(eq(menus.id, params.id)).returning();
    if (!deleted) return notFound("Menu item not found");
    return ok({ id: deleted.id });
  } catch (err) {
    console.error(err);
    return serverError();
  }
}
