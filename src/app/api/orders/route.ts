import { db } from "@/db";
import { menus, orders, orderItems } from "@/db/schema";
import { inArray, desc } from "drizzle-orm";
import { badRequest, ok, serverError, shortCode, unauthorized } from "@/lib/api";
import { requireAdmin } from "@/lib/auth-server";

export const dynamic = "force-dynamic";

export async function GET() {
  const session = await requireAdmin();
  if (!session) return unauthorized();
  try {
    const rows = await db.select().from(orders).orderBy(desc(orders.createdAt));
    const ids = rows.map((r) => r.id);
    const items = ids.length
      ? await db.select().from(orderItems).where(inArray(orderItems.orderId, ids))
      : [];
    const grouped = rows.map((o) => ({
      ...o,
      items: items.filter((i) => i.orderId === o.id),
    }));
    return ok(grouped);
  } catch (err) {
    console.error(err);
    return serverError();
  }
}

type Incoming = {
  customerName: string;
  serviceMode: "DINE_IN" | "TAKEAWAY";
  tableNumber?: string;
  phoneNumber?: string;
  items: { menuId: string; quantity: number }[];
};

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as Incoming;
    if (!body.customerName?.trim()) return badRequest("customerName is required");
    if (!["DINE_IN", "TAKEAWAY"].includes(body.serviceMode)) return badRequest("invalid serviceMode");
    if (!Array.isArray(body.items) || body.items.length === 0) return badRequest("items must be non-empty");

    const menuIds = body.items.map((i) => i.menuId);
    const menuRows = await db.select().from(menus).where(inArray(menus.id, menuIds));
    if (menuRows.length !== new Set(menuIds).size) return badRequest("unknown menu item");

    const lines = body.items.map((line) => {
      const m = menuRows.find((x) => x.id === line.menuId)!;
      const unitPrice = Number(m.price);
      if (!m.isAvailable) throw new Error(`Item not available: ${m.name}`);
      if (!Number.isInteger(line.quantity) || line.quantity <= 0) throw new Error("bad quantity");
      return {
        menuId: m.id,
        menuNameSnapshot: m.name,
        unitPriceSnapshot: m.price,
        quantity: line.quantity,
        lineTotal: unitPrice * line.quantity,
      };
    });

    const total = lines.reduce((s, l) => s + l.lineTotal, 0);
    const code = shortCode("WRT");

    const [order] = await db
      .insert(orders)
      .values({
        code,
        customerName: body.customerName.trim(),
        serviceMode: body.serviceMode,
        tableNumber: body.serviceMode === "DINE_IN" ? body.tableNumber ?? null : null,
        phoneNumber: body.phoneNumber ?? null,
        totalPrice: total.toFixed(2),
        status: "PENDING",
      })
      .returning();

    const insertedItems = await db
      .insert(orderItems)
      .values(
        lines.map((l) => ({
          orderId: order.id,
          menuId: l.menuId,
          menuNameSnapshot: l.menuNameSnapshot,
          unitPriceSnapshot: l.unitPriceSnapshot,
          quantity: l.quantity,
        }))
      )
      .returning();

    return ok({ ...order, items: insertedItems }, { status: 201 });
  } catch (err) {
    console.error(err);
    return serverError(err instanceof Error ? err.message : "Server error");
  }
}
