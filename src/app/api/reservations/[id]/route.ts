import { db } from "@/db";
import { reservations } from "@/db/schema";
import { eq } from "drizzle-orm";
import { badRequest, notFound, ok, serverError, unauthorized } from "@/lib/api";
import { requireAdmin } from "@/lib/auth-server";

const VALID = ["PENDING", "CONFIRMED", "COMPLETED", "CANCELLED"];

export const dynamic = "force-dynamic";

export async function GET(_: Request, { params }: { params: { id: string } }) {
  try {
    const [row] = await db.select().from(reservations).where(eq(reservations.id, params.id));
    if (!row) return notFound();
    return ok(row);
  } catch (err) {
    console.error(err);
    return serverError();
  }
}

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  const session = await requireAdmin();
  if (!session) return unauthorized();
  try {
    const body = await req.json();
    if (!VALID.includes(body.status)) return badRequest("invalid status");
    const [updated] = await db
      .update(reservations)
      .set({ status: body.status })
      .where(eq(reservations.id, params.id))
      .returning();
    if (!updated) return notFound();
    return ok(updated);
  } catch (err) {
    console.error(err);
    return serverError();
  }
}
