"use client";

import { useEffect, useState } from "react";
import { useStore } from "@/lib/store";
import { useLocale } from "@/lib/i18n";
import { formatEUR } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import type { Order } from "@/lib/types";

const NEXT: Record<Order["status"], Order["status"][]> = {
  PENDING: ["PREPARING", "CANCELLED"],
  PREPARING: ["READY", "CANCELLED"],
  READY: ["COMPLETED"],
  COMPLETED: [],
  CANCELLED: [],
};

export default function AdminOrdersPage() {
  const { orders, refreshOrders, setOrderStatus } = useStore();
  const { t } = useLocale();
  const [tab, setTab] = useState<"all" | "DINE_IN" | "TAKEAWAY">("all");

  useEffect(() => {
    refreshOrders();
  }, [refreshOrders]);

  const filtered = orders.filter((o) => (tab === "all" ? true : o.serviceMode === tab));

  return (
    <div className="p-8 lg:p-12">
      <header className="border-b border-cocoa-600/15 pb-8">
        <p className="font-mono text-[0.7rem] uppercase tracking-[0.25em] text-cocoa-500/70">— Kitchen Queue</p>
        <h1 className="mt-3 font-display font-light text-[clamp(2rem,3.5vw,3.2rem)] leading-tight tracking-tight">
          {t("admin.orders")}
        </h1>
      </header>

      <Tabs value={tab} onValueChange={(v) => setTab(v as any)} className="mt-8">
        <TabsList>
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="DINE_IN">Dine-in</TabsTrigger>
          <TabsTrigger value="TAKEAWAY">Take-away</TabsTrigger>
        </TabsList>
        <TabsContent value={tab}>
          {filtered.length === 0 ? (
            <p className="text-sm text-cocoa-500/70 py-12">No orders.</p>
          ) : (
            <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-px bg-cocoa-600/10 border border-cocoa-600/10">
              {filtered.map((o) => (
                <article key={o.id} className="bg-cream-50 p-6 flex flex-col">
                  <header className="flex items-start justify-between">
                    <div>
                      <p className="font-mono text-[0.6rem] uppercase tracking-[0.22em] text-cocoa-500/60">
                        {new Date(o.createdAt).toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" })}
                      </p>
                      <p className="font-display text-2xl tracking-tight mt-1">{o.code}</p>
                    </div>
                    <Badge
                      variant={
                        o.status === "PENDING" ? "outline" :
                        o.status === "PREPARING" ? "turmeric" :
                        o.status === "READY" ? "terra" :
                        o.status === "COMPLETED" ? "soft" : "terra"
                      }
                    >
                      {o.status}
                    </Badge>
                  </header>

                  <p className="mt-3 font-mono text-[0.65rem] uppercase tracking-[0.18em] text-cocoa-500/70">
                    {o.customerName} · {o.serviceMode === "DINE_IN" ? `Table ${o.tableNumber}` : o.phoneNumber}
                  </p>

                  <ul className="mt-4 border-y border-cocoa-600/10 py-3 space-y-1.5 text-sm">
                    {o.items?.map((i) => (
                      <li key={i.id} className="flex justify-between">
                        <span>{i.quantity}× {i.menuNameSnapshot}</span>
                        <span className="font-mono text-xs text-cocoa-500">{formatEUR(Number(i.unitPriceSnapshot) * i.quantity)}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 flex items-center justify-between">
                    <span className="font-mono text-[0.65rem] uppercase tracking-[0.22em] text-cocoa-500/70">Total</span>
                    <span className="font-display text-xl">{formatEUR(Number(o.totalPrice))}</span>
                  </div>

                  {(NEXT[o.status] ?? []).length > 0 && (
                    <div className="mt-5 flex gap-2 flex-wrap">
                      {(NEXT[o.status] ?? []).map((next) => (
                        <button
                          key={next}
                          onClick={() => setOrderStatus(o.id, next)}
                          className={`h-9 px-4 font-mono text-[0.65rem] uppercase tracking-[0.18em] transition ${
                            next === "CANCELLED"
                              ? "border border-terra-500/40 text-terra-500 hover:bg-terra-500 hover:text-cream-50"
                              : "bg-cocoa-600 text-cream-50 hover:bg-terra-500"
                          }`}
                        >
                          → {next}
                        </button>
                      ))}
                    </div>
                  )}
                </article>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
