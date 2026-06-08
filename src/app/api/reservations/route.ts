import { db } from "@/db";
import { reservations } from "@/db/schema";
import { desc } from "drizzle-orm";
import { badRequest, ok, serverError, shortCode, unauthorized } from "@/lib/api";
import { requireAdmin } from "@/lib/auth-server";

export const dynamic = "force-dynamic";

export async function GET() {
  const session = await requireAdmin();
  if (!session) return unauthorized();
  try {
    const rows = await db.select().from(reservations).orderBy(desc(reservations.createdAt));
    return ok(rows);
  } catch (err) {
    console.error(err);
    return serverError();
  }
}

type Incoming = {
  customerName: string;
  phoneNumber: string;
  reservationDate: string;
  reservationTime: string;
  numberOfPeople: number;
};

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as Incoming;
    if (!body.customerName?.trim()) return badRequest("customerName required");
    if (!body.phoneNumber?.trim()) return badRequest("phoneNumber required");
    if (!body.reservationDate) return badRequest("reservationDate required");
    if (!body.reservationTime) return badRequest("reservationTime required");
    if (!Number.isInteger(body.numberOfPeople) || body.numberOfPeople < 1)
      return badRequest("numberOfPeople must be >=1");

    const code = shortCode("RSV");
    const [created] = await db
      .insert(reservations)
      .values({
        code,
        customerName: body.customerName.trim(),
        phoneNumber: body.phoneNumber.trim(),
        reservationDate: body.reservationDate,
        reservationTime: body.reservationTime,
        numberOfPeople: body.numberOfPeople,
        status: "PENDING",
      })
      .returning();
    return ok(created, { status: 201 });
  } catch (err) {
    console.error(err);
    return serverError();
  }
}
