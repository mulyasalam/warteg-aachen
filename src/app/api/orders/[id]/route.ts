import { db } from "@/db";
import { orders, orderItems } from "@/db/schema";
import { eq } from "drizzle-orm";
import { badRequest, notFound, ok, serverError, unauthorized } from "@/lib/api";
import { requireAdmin } from "@/lib/auth-server";

const VALID = ["PENDING", "PREPARING", "READY", "COMPLETED", "CANCELLED"];

export const dynamic = "force-dynamic";

export async function GET(_: Request, { params }: { params: { id: string } }) {
  try {
    const [order] = await db.select().from(orders).where(eq(orders.id, params.id));
    if (!order) return notFound();
    const items = await db.select().from(orderItems).where(eq(orderItems.orderId, order.id));
    return ok({ ...order, items });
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
      .update(orders)
      .set({ status: body.status })
      .where(eq(orders.id, params.id))
      .returning();
    if (!updated) return notFound();
    return ok(updated);
  } catch (err) {
    console.error(err);
    return serverError();
  }
}
