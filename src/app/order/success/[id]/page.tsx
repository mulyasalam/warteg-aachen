"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useLocale } from "@/lib/i18n";
import { useStore } from "@/lib/store";
import { formatEUR } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2 } from "lucide-react";
import type { Order } from "@/lib/types";

export default function OrderSuccessPage() {
  const params = useParams<{ id: string }>();
  const { t } = useLocale();
  const { fetchOrder } = useStore();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrder(params.id).then((o) => {
      setOrder(o);
      setLoading(false);
    });
  }, [params.id, fetchOrder]);

  if (loading) {
    return (
      <div className="mx-auto max-w-2xl px-6 py-24 text-center">
        <p className="font-mono text-[0.7rem] uppercase tracking-[0.22em] text-cocoa-500/60">Loading…</p>
      </div>
    );
  }
  if (!order) {
    return (
      <div className="mx-auto max-w-2xl px-6 py-24 text-center">
        <h1 className="font-display text-3xl">—</h1>
        <p className="mt-4 text-cocoa-500">Order not found.</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-6 py-16 lg:py-24">
      <div className="text-center">
        <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-sage-500/15 text-sage-500 mb-6">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <Badge variant="outline" className="mb-4">
          {t("checkout.title")} · {order.serviceMode === "DINE_IN" ? t("checkout.dinein") : t("checkout.takeaway")}
        </Badge>
        <h1 className="font-display font-light text-[clamp(2.4rem,5vw,4rem)] leading-tight tracking-tight">
          {t("success.title")}
        </h1>
        <p className="mt-4 text-cocoa-500 max-w-md mx-auto">{t("success.body")}</p>
      </div>

      <div className="mt-12 border border-cocoa-600/15 p-8 lg:p-10 bg-cream-100">
        <div className="flex items-center justify-between border-b border-cocoa-600/15 pb-5">
          <span className="font-mono text-[0.7rem] uppercase tracking-[0.22em] text-cocoa-500/70">Code</span>
          <span className="font-display text-3xl tracking-tight">{order.code}</span>
        </div>

        <dl className="mt-6 grid grid-cols-2 gap-y-4 font-mono text-xs">
          <dt className="text-cocoa-500/70 uppercase tracking-[0.18em]">{t("checkout.name")}</dt>
          <dd className="text-right">{order.customerName}</dd>
          {order.tableNumber && (
            <>
              <dt className="text-cocoa-500/70 uppercase tracking-[0.18em]">{t("checkout.table")}</dt>
              <dd className="text-right">{order.tableNumber}</dd>
            </>
          )}
          {order.phoneNumber && (
            <>
              <dt className="text-cocoa-500/70 uppercase tracking-[0.18em]">{t("checkout.phone")}</dt>
              <dd className="text-right">{order.phoneNumber}</dd>
            </>
          )}
        </dl>

        <ul className="mt-8 divide-y divide-cocoa-600/10 border-t border-cocoa-600/15">
          {order.items?.map((i) => (
            <li key={i.id} className="py-3 flex items-center justify-between">
              <div>
                <p className="font-display text-base">{i.menuNameSnapshot}</p>
                <p className="font-mono text-xs text-cocoa-500/70">× {i.quantity}</p>
              </div>
              <span className="font-mono text-sm">{formatEUR(Number(i.unitPriceSnapshot) * i.quantity)}</span>
            </li>
          ))}
        </ul>

        <div className="mt-5 pt-5 border-t border-cocoa-600/15 flex items-baseline justify-between">
          <span className="font-mono text-[0.7rem] uppercase tracking-[0.22em] text-cocoa-500/70">Total</span>
          <span className="font-display text-3xl tracking-tight">{formatEUR(Number(order.totalPrice))}</span>
        </div>
      </div>

      <div className="mt-10 flex justify-center">
        <Button asChild variant="outline"><Link href="/">{t("success.back")}</Link></Button>
      </div>
    </div>
  );
}
