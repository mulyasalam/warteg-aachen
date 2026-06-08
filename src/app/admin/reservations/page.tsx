"use client";

import { useEffect } from "react";
import { useStore } from "@/lib/store";
import { useLocale } from "@/lib/i18n";
import { Badge } from "@/components/ui/badge";
import type { Reservation } from "@/lib/types";

const NEXT: Record<Reservation["status"], Reservation["status"][]> = {
  PENDING: ["CONFIRMED", "CANCELLED"],
  CONFIRMED: ["COMPLETED", "CANCELLED"],
  COMPLETED: [],
  CANCELLED: [],
};

export default function AdminReservationsPage() {
  const { reservations, refreshReservations, setReservationStatus } = useStore();
  const { t } = useLocale();

  useEffect(() => {
    refreshReservations();
  }, [refreshReservations]);

  return (
    <div className="p-8 lg:p-12">
      <header className="border-b border-cocoa-600/15 pb-8">
        <p className="font-mono text-[0.7rem] uppercase tracking-[0.25em] text-cocoa-500/70">— Floor Planning</p>
        <h1 className="mt-3 font-display font-light text-[clamp(2rem,3.5vw,3.2rem)] leading-tight tracking-tight">
          {t("admin.reservations")}
        </h1>
      </header>

      <div className="mt-10 overflow-x-auto border border-cocoa-600/10">
        <table className="w-full text-sm">
          <thead className="bg-cocoa-600 text-cream-50">
            <tr className="font-mono text-[0.65rem] uppercase tracking-[0.22em]">
              <th className="text-left px-4 py-3">Code</th>
              <th className="text-left px-4 py-3">Name</th>
              <th className="text-left px-4 py-3">Phone</th>
              <th className="text-left px-4 py-3">Date</th>
              <th className="text-left px-4 py-3">Time</th>
              <th className="text-left px-4 py-3">Pax</th>
              <th className="text-left px-4 py-3">Status</th>
              <th className="text-right px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-cocoa-600/10">
            {reservations.length === 0 ? (
              <tr><td colSpan={8} className="px-4 py-12 text-center text-cocoa-500/70">No reservations yet.</td></tr>
            ) : (
              reservations.map((r) => (
                <tr key={r.id} className="bg-cream-50 hover:bg-cream-100/60 transition-colors">
                  <td className="px-4 py-4 font-display text-base">{r.code}</td>
                  <td className="px-4 py-4">{r.customerName}</td>
                  <td className="px-4 py-4 font-mono text-xs">{r.phoneNumber}</td>
                  <td className="px-4 py-4 font-mono text-xs">{r.reservationDate}</td>
                  <td className="px-4 py-4 font-mono text-xs">{r.reservationTime}</td>
                  <td className="px-4 py-4 font-mono text-xs">{r.numberOfPeople}</td>
                  <td className="px-4 py-4">
                    <Badge
                      variant={
                        r.status === "CONFIRMED" ? "turmeric" :
                        r.status === "COMPLETED" ? "soft" :
                        r.status === "CANCELLED" ? "terra" : "outline"
                      }
                    >
                      {r.status}
                    </Badge>
                  </td>
                  <td className="px-4 py-4 text-right">
                    <div className="inline-flex gap-2">
                      {(NEXT[r.status] ?? []).map((next) => (
                        <button
                          key={next}
                          onClick={() => setReservationStatus(r.id, next)}
                          className={`h-8 px-3 font-mono text-[0.6rem] uppercase tracking-[0.18em] transition ${
                            next === "CANCELLED"
                              ? "border border-terra-500/40 text-terra-500 hover:bg-terra-500 hover:text-cream-50"
                              : "bg-cocoa-600 text-cream-50 hover:bg-terra-500"
                          }`}
                        >
                          → {next}
                        </button>
                      ))}
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
