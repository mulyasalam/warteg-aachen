"use client";

import { useEffect } from "react";
import { useStore } from "@/lib/store";
import { useLocale } from "@/lib/i18n";
import { formatEUR } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { ArrowUpRight, TrendingUp } from "lucide-react";

export default function AdminDashboard() {
  const { t } = useLocale();
  const { orders, reservations, menu, refreshOrders, refreshReservations } = useStore();

  useEffect(() => {
    refreshOrders();
    refreshReservations();
  }, [refreshOrders, refreshReservations]);

  const now = new Date();
  const startOfToday = new Date(now);
  startOfToday.setHours(0, 0, 0, 0);

  const startOfWeek = new Date(startOfToday);
  const dow = (startOfWeek.getDay() + 6) % 7;
  startOfWeek.setDate(startOfWeek.getDate() - dow);

  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

  const startOfYesterday = new Date(startOfToday);
  startOfYesterday.setDate(startOfYesterday.getDate() - 1);

  const tsOf = (o: { createdAt: string }) => new Date(o.createdAt).getTime();

  const revenueSince = (fromMs: number, toMs = Infinity) =>
    orders.reduce(
      (s, o) =>
        o.status !== "CANCELLED" && tsOf(o) >= fromMs && tsOf(o) < toMs ? s + Number(o.totalPrice) : s,
      0
    );

  const todayOrders = orders.filter((o) => tsOf(o) >= startOfToday.getTime());
  const pendingOrders = orders.filter((o) => o.status === "PENDING" || o.status === "PREPARING");

  const dailyRev = revenueSince(startOfToday.getTime());
  const weeklyRev = revenueSince(startOfWeek.getTime());
  const monthlyRev = revenueSince(startOfMonth.getTime());
  const yesterdayRev = revenueSince(startOfYesterday.getTime(), startOfToday.getTime());

  const dayDelta = yesterdayRev > 0 ? ((dailyRev - yesterdayRev) / yesterdayRev) * 100 : null;

  const upcomingRes = reservations.filter((r) => r.status === "PENDING" || r.status === "CONFIRMED");
  const lowStock = menu.filter((m) => !m.isAvailable);

  return (
    <div className="p-8 lg:p-12">
      <header className="flex items-end justify-between flex-wrap gap-4 border-b border-cocoa-600/15 pb-8">
        <div>
          <p className="font-mono text-[0.7rem] uppercase tracking-[0.25em] text-cocoa-500/70">— {t("common.today")}</p>
          <h1 className="mt-3 font-display font-light text-[clamp(2rem,3.5vw,3.2rem)] leading-tight tracking-tight">
            {t("admin.dash")}
          </h1>
        </div>
        <p className="font-mono text-[0.65rem] uppercase tracking-[0.22em] text-cocoa-500/60">
          {now.toLocaleDateString("de-DE", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
        </p>
      </header>

      <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-px bg-cocoa-600/10 border border-cocoa-600/10">
        <KPI label="Pesanan Hari Ini" value={todayOrders.length.toString()} sub={`${pendingOrders.length} aktif`} />
        <KPI label="Antrian Dapur" value={pendingOrders.length.toString()} accent />
        <KPI label="Reservasi" value={upcomingRes.length.toString()} sub="akan datang" />
        <KPI label="Item Habis" value={lowStock.length.toString()} sub={lowStock.length > 0 ? "perlu update" : "stok aman"} />
      </div>

      <section className="mt-12">
        <div className="flex items-end justify-between flex-wrap gap-4 mb-5">
          <div>
            <p className="font-mono text-[0.7rem] uppercase tracking-[0.25em] text-cocoa-500/70">— Penghasilan</p>
            <h2 className="mt-2 font-display text-3xl tracking-tight">Ringkasan Pendapatan</h2>
          </div>
          <p className="font-mono text-[0.65rem] uppercase tracking-[0.22em] text-cocoa-500/60 inline-flex items-center gap-2">
            <TrendingUp className="h-3.5 w-3.5" />
            Pesanan dibatalkan tidak dihitung
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-cocoa-600/10 border border-cocoa-600/10">
          <RevenueCard
            label="Harian"
            sub={`Sejak ${startOfToday.toLocaleDateString("de-DE", { day: "2-digit", month: "short" })}`}
            value={dailyRev}
            footer={dayDelta === null ? "— vs kemarin" : `${dayDelta >= 0 ? "▲" : "▼"} ${Math.abs(dayDelta).toFixed(1)}% vs kemarin`}
            tone={dayDelta === null ? "neutral" : dayDelta >= 0 ? "up" : "down"}
            accent
          />
          <RevenueCard
            label="Mingguan"
            sub={`Sejak ${startOfWeek.toLocaleDateString("de-DE", { day: "2-digit", month: "short" })}`}
            value={weeklyRev}
            footer={`${orders.filter((o) => o.status !== "CANCELLED" && tsOf(o) >= startOfWeek.getTime()).length} pesanan minggu ini`}
          />
          <RevenueCard
            label="Bulanan"
            sub={now.toLocaleDateString("id-ID", { month: "long", year: "numeric" })}
            value={monthlyRev}
            footer={`${orders.filter((o) => o.status !== "CANCELLED" && tsOf(o) >= startOfMonth.getTime()).length} pesanan bulan ini`}
          />
        </div>
      </section>

      <div className="mt-12 grid lg:grid-cols-2 gap-px bg-cocoa-600/10 border border-cocoa-600/10">
        <div className="bg-cream-50 p-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-display text-2xl tracking-tight">Recent Orders</h2>
            <Link href="/admin/orders" className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-cocoa-500 hover:text-terra-500 inline-flex items-center gap-1">
              View all <ArrowUpRight className="h-3 w-3" />
            </Link>
          </div>
          {orders.length === 0 ? (
            <p className="text-sm text-cocoa-500/70">No orders yet.</p>
          ) : (
            <ul className="divide-y divide-cocoa-600/10">
              {orders.slice(0, 5).map((o) => (
                <li key={o.id} className="py-3 flex items-center justify-between">
                  <div>
                    <p className="font-display text-base">{o.code}</p>
                    <p className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-cocoa-500/70">
                      {o.customerName} · {o.serviceMode === "DINE_IN" ? "Dine-in" : "Take-away"}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-mono text-sm">{formatEUR(Number(o.totalPrice))}</p>
                    <Badge variant="outline" className="mt-1">{o.status}</Badge>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="bg-cream-50 p-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-display text-2xl tracking-tight">Upcoming Reservations</h2>
            <Link href="/admin/reservations" className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-cocoa-500 hover:text-terra-500 inline-flex items-center gap-1">
              View all <ArrowUpRight className="h-3 w-3" />
            </Link>
          </div>
          {upcomingRes.length === 0 ? (
            <p className="text-sm text-cocoa-500/70">No upcoming reservations.</p>
          ) : (
            <ul className="divide-y divide-cocoa-600/10">
              {upcomingRes.slice(0, 5).map((r) => (
                <li key={r.id} className="py-3 flex items-center justify-between">
                  <div>
                    <p className="font-display text-base">{r.customerName}</p>
                    <p className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-cocoa-500/70">
                      {r.reservationDate} · {r.reservationTime} · {r.numberOfPeople} pax
                    </p>
                  </div>
                  <Badge variant={r.status === "CONFIRMED" ? "turmeric" : "outline"}>{r.status}</Badge>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {lowStock.length > 0 && (
        <div className="mt-12 border border-cocoa-600/15 p-8 bg-terra-500/5">
          <h3 className="font-display text-xl tracking-tight">Currently sold out</h3>
          <p className="text-sm text-cocoa-500 mt-1">Items deactivated for customers right now.</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {lowStock.map((m) => (
              <li key={m.id}>
                <Badge variant="terra">{m.name}</Badge>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

function RevenueCard({
  label, sub, value, footer, tone = "neutral", accent,
}: { label: string; sub: string; value: number; footer: string; tone?: "up" | "down" | "neutral"; accent?: boolean }) {
  const toneClass =
    tone === "up"
      ? accent ? "text-turmeric-400" : "text-sage-500"
      : tone === "down"
      ? accent ? "text-terra-400" : "text-terra-500"
      : accent ? "text-cream-50/60" : "text-cocoa-500/60";
  return (
    <div className={`p-8 lg:p-9 ${accent ? "bg-cocoa-600 text-cream-50" : "bg-cream-50"}`}>
      <div className="flex items-baseline justify-between">
        <p className={`font-mono text-[0.65rem] uppercase tracking-[0.22em] ${accent ? "text-cream-50/70" : "text-cocoa-500/70"}`}>{label}</p>
        <p className={`font-mono text-[0.6rem] uppercase tracking-[0.18em] ${accent ? "text-cream-50/50" : "text-cocoa-500/50"}`}>{sub}</p>
      </div>
      <p className="mt-5 font-display font-light text-[clamp(2.4rem,4vw,3.6rem)] leading-none tracking-tight">{formatEUR(value)}</p>
      <p className={`mt-4 font-mono text-[0.65rem] uppercase tracking-[0.18em] ${toneClass}`}>{footer}</p>
    </div>
  );
}

function KPI({ label, value, sub, accent }: { label: string; value: string; sub?: string; accent?: boolean }) {
  return (
    <div className={`p-7 ${accent ? "bg-terra-500 text-cream-50" : "bg-cream-50"}`}>
      <p className={`font-mono text-[0.65rem] uppercase tracking-[0.22em] ${accent ? "text-cream-50/70" : "text-cocoa-500/70"}`}>{label}</p>
      <p className="mt-4 font-display font-light text-5xl leading-none tracking-tight">{value}</p>
      {sub && <p className={`mt-3 font-mono text-[0.65rem] uppercase tracking-[0.18em] ${accent ? "text-cream-50/60" : "text-cocoa-500/60"}`}>{sub}</p>}
    </div>
  );
}
