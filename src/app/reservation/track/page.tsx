"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useLocale } from "@/lib/i18n";
import { useStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import type { Reservation } from "@/lib/types";

const STEPS: ("PENDING" | "CONFIRMED" | "COMPLETED")[] = ["PENDING", "CONFIRMED", "COMPLETED"];

function TrackInner() {
  const { t } = useLocale();
  const { trackReservation } = useStore();
  const sp = useSearchParams();
  const initial = sp.get("code") ?? "";
  const [code, setCode] = useState(initial);
  const [r, setR] = useState<Reservation | null>(null);
  const [searched, setSearched] = useState(false);
  const [loading, setLoading] = useState(false);

  const doSearch = async (q: string) => {
    setLoading(true);
    setSearched(true);
    const res = await trackReservation(q.trim());
    setR(res);
    setLoading(false);
  };

  useEffect(() => {
    if (initial) doSearch(initial);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initial]);

  const stepIdx = r ? STEPS.indexOf(r.status as any) : -1;

  return (
    <div className="mx-auto max-w-3xl px-6 py-16 lg:py-24">
      <p className="font-mono text-[0.7rem] uppercase tracking-[0.25em] text-cocoa-500/70">— {t("nav.track")}</p>
      <h1 className="mt-3 font-display font-light text-[clamp(2.4rem,5vw,4rem)] leading-tight tracking-tight">
        {t("track.title")}
      </h1>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          doSearch(code);
        }}
        className="mt-10 flex flex-col sm:flex-row sm:items-end gap-4 max-w-xl"
      >
        <div className="flex-1">
          <Label htmlFor="code">{t("track.code")}</Label>
          <Input id="code" required value={code} onChange={(e) => setCode(e.target.value)} placeholder="RSV-XXXXXX" />
        </div>
        <Button type="submit" disabled={loading}>{loading ? "…" : t("track.find")}</Button>
      </form>

      {searched && !loading && !r && (
        <p className="mt-8 font-mono text-sm text-terra-500">{t("track.notfound")}</p>
      )}

      {r && (
        <div className="mt-12 border border-cocoa-600/15 bg-cream-100 p-8 lg:p-10">
          <div className="flex items-center justify-between border-b border-cocoa-600/15 pb-5">
            <Badge variant={r.status === "CONFIRMED" ? "turmeric" : r.status === "CANCELLED" ? "terra" : "outline"}>
              {t(`status.${r.status.toLowerCase()}` as any)}
            </Badge>
            <span className="font-display text-2xl tracking-tight">{r.code}</span>
          </div>

          {r.status !== "CANCELLED" ? (
            <div className="mt-10 grid grid-cols-3 gap-3">
              {STEPS.map((s, i) => {
                const active = i <= stepIdx;
                return (
                  <div key={s} className="relative">
                    <div className={`h-1 ${active ? "bg-terra-500" : "bg-cocoa-600/15"} transition-colors`} />
                    <p className={`mt-3 font-mono text-[0.65rem] uppercase tracking-[0.18em] ${active ? "text-cocoa-600" : "text-cocoa-500/50"}`}>
                      {t(`status.${s.toLowerCase()}` as any)}
                    </p>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="mt-8 font-mono text-sm text-terra-500">{t("status.cancelled")}</p>
          )}

          <dl className="mt-10 grid grid-cols-2 gap-y-4 font-mono text-xs">
            <dt className="text-cocoa-500/70 uppercase tracking-[0.18em]">{t("checkout.name")}</dt>
            <dd className="text-right">{r.customerName}</dd>
            <dt className="text-cocoa-500/70 uppercase tracking-[0.18em]">{t("reserve.date")}</dt>
            <dd className="text-right">{r.reservationDate} · {r.reservationTime}</dd>
            <dt className="text-cocoa-500/70 uppercase tracking-[0.18em]">{t("reserve.guests")}</dt>
            <dd className="text-right">{r.numberOfPeople}</dd>
          </dl>
        </div>
      )}
    </div>
  );
}

export default function TrackPage() {
  return (
    <Suspense fallback={null}>
      <TrackInner />
    </Suspense>
  );
}
