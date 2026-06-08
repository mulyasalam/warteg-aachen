"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useLocale } from "@/lib/i18n";
import { useStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";
import type { Reservation } from "@/lib/types";

export default function ReservationSuccessPage() {
  const params = useParams<{ id: string }>();
  const { t } = useLocale();
  const { fetchReservation } = useStore();
  const [r, setR] = useState<Reservation | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchReservation(params.id).then((res) => {
      setR(res);
      setLoading(false);
    });
  }, [params.id, fetchReservation]);

  if (loading) {
    return (
      <div className="mx-auto max-w-2xl px-6 py-24 text-center">
        <p className="font-mono text-[0.7rem] uppercase tracking-[0.22em] text-cocoa-500/60">Loading…</p>
      </div>
    );
  }
  if (!r) {
    return (
      <div className="mx-auto max-w-2xl px-6 py-24 text-center">
        <h1 className="font-display text-3xl">—</h1>
        <p className="mt-4 text-cocoa-500">Not found.</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-6 py-16 lg:py-24">
      <div className="text-center">
        <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-turmeric-500/20 text-turmeric-600 mb-6">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <h1 className="font-display font-light text-[clamp(2.4rem,5vw,4rem)] leading-tight tracking-tight">
          {t("reserve.success")}
        </h1>
      </div>

      <div className="mt-12 border border-cocoa-600/15 p-8 lg:p-10 bg-cream-100">
        <div className="flex items-center justify-between border-b border-cocoa-600/15 pb-5">
          <span className="font-mono text-[0.7rem] uppercase tracking-[0.22em] text-cocoa-500/70">Reservation Code</span>
          <span className="font-display text-3xl tracking-tight">{r.code}</span>
        </div>
        <dl className="mt-6 grid grid-cols-2 gap-y-4 font-mono text-xs">
          <dt className="text-cocoa-500/70 uppercase tracking-[0.18em]">{t("checkout.name")}</dt>
          <dd className="text-right">{r.customerName}</dd>
          <dt className="text-cocoa-500/70 uppercase tracking-[0.18em]">{t("reserve.date")}</dt>
          <dd className="text-right">{r.reservationDate} · {r.reservationTime}</dd>
          <dt className="text-cocoa-500/70 uppercase tracking-[0.18em]">{t("reserve.guests")}</dt>
          <dd className="text-right">{r.numberOfPeople}</dd>
          <dt className="text-cocoa-500/70 uppercase tracking-[0.18em]">{t("track.status")}</dt>
          <dd className="text-right">{t(`status.${r.status.toLowerCase()}` as any)}</dd>
        </dl>
      </div>

      <div className="mt-10 flex justify-center gap-3">
        <Button asChild variant="outline"><Link href="/">{t("success.back")}</Link></Button>
        <Button asChild><Link href={`/reservation/track?code=${r.code}`}>{t("reserve.track")}</Link></Button>
      </div>
    </div>
  );
}
