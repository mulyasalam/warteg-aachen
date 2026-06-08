import { db } from "@/db";
import { reservations } from "@/db/schema";
import { eq } from "drizzle-orm";
import { notFound, ok, serverError } from "@/lib/api";

export const dynamic = "force-dynamic";

export async function GET(_: Request, { params }: { params: { code: string } }) {
  try {
    const code = decodeURIComponent(params.code).toUpperCase();
    const [row] = await db.select().from(reservations).where(eq(reservations.code, code));
    if (!row) return notFound("Reservation not found");
    return ok(row);
  } catch (err) {
    console.error(err);
    return serverError();
  }
}
