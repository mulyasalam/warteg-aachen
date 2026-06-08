"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useStore } from "@/lib/store";
import { CalendarRange, ClipboardList, X } from "lucide-react";

type Toast = {
  id: string;
  kind: "order" | "reservation";
  code: string;
  title: string;
  body: string;
  href: string;
  ts: number;
};

const POLL_MS = 8000;
const TOAST_TTL = 12000;
const SEEN_KEY_O = "warteg-admin-seen-orders";
const SEEN_KEY_R = "warteg-admin-seen-res";

function loadSet(key: string): Set<string> {
  if (typeof window === "undefined") return new Set();
  try {
    const raw = localStorage.getItem(key);
    return new Set(raw ? (JSON.parse(raw) as string[]) : []);
  } catch {
    return new Set();
  }
}
function saveSet(key: string, set: Set<string>) {
  if (typeof window === "undefined") return;
  localStorage.setItem(key, JSON.stringify(Array.from(set).slice(-500)));
}

function playChime() {
  if (typeof window === "undefined") return;
  try {
    const Ctx = (window.AudioContext || (window as any).webkitAudioContext) as typeof AudioContext;
    if (!Ctx) return;
    const ctx = new Ctx();
    const now = ctx.currentTime;

    // Two-tone bell: a perfect fifth, gently rung
    const tones = [
      { f: 880, t: 0 },
      { f: 1320, t: 0.08 },
    ];
    tones.forEach(({ f, t }) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = "sine";
      o.frequency.value = f;
      g.gain.setValueAtTime(0, now + t);
      g.gain.linearRampToValueAtTime(0.06, now + t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, now + t + 0.55);
      o.connect(g).connect(ctx.destination);
      o.start(now + t);
      o.stop(now + t + 0.6);
    });
  } catch {
    /* sound is optional */
  }
}

export function AdminNotifications() {
  const { orders, reservations, refreshOrders, refreshReservations } = useStore();
  const seenOrders = useRef<Set<string>>(new Set());
  const seenRes = useRef<Set<string>>(new Set());
  const initialized = useRef(false);
  const [toasts, setToasts] = useState<Toast[]>([]);

  // Hydrate seen IDs once
  useEffect(() => {
    seenOrders.current = loadSet(SEEN_KEY_O);
    seenRes.current = loadSet(SEEN_KEY_R);
  }, []);

  // Initial fetch + interval poll
  useEffect(() => {
    let cancelled = false;
    const tick = async () => {
      try {
        await Promise.all([refreshOrders(), refreshReservations()]);
      } catch {
        /* swallow — handled in store */
      }
    };
    tick();
    const id = setInterval(() => {
      if (!cancelled) tick();
    }, POLL_MS);
    return () => {
      cancelled = true;
      clearInterval(id);
    };
  }, [refreshOrders, refreshReservations]);

  // Diff against seen sets
  useEffect(() => {
    if (!initialized.current) {
      // First load after sign-in — baseline existing rows, no toasts.
      orders.forEach((o) => seenOrders.current.add(o.id));
      reservations.forEach((r) => seenRes.current.add(r.id));
      saveSet(SEEN_KEY_O, seenOrders.current);
      saveSet(SEEN_KEY_R, seenRes.current);
      initialized.current = true;
      return;
    }

    const fresh: Toast[] = [];
    orders.forEach((o) => {
      if (!seenOrders.current.has(o.id)) {
        seenOrders.current.add(o.id);
        fresh.push({
          id: `o-${o.id}`,
          kind: "order",
          code: o.code,
          title: "Pesanan baru",
          body: `${o.customerName} · ${o.serviceMode === "DINE_IN" ? "Dine-in" : "Take-away"}${
            o.tableNumber ? ` · Meja ${o.tableNumber}` : ""
          }`,
          href: "/admin/orders",
          ts: Date.now(),
        });
      }
    });
    reservations.forEach((r) => {
      if (!seenRes.current.has(r.id)) {
        seenRes.current.add(r.id);
        fresh.push({
          id: `r-${r.id}`,
          kind: "reservation",
          code: r.code,
          title: "Reservasi baru",
          body: `${r.customerName} · ${r.reservationDate} ${r.reservationTime} · ${r.numberOfPeople} tamu`,
          href: "/admin/reservations",
          ts: Date.now(),
        });
      }
    });

    if (fresh.length > 0) {
      saveSet(SEEN_KEY_O, seenOrders.current);
      saveSet(SEEN_KEY_R, seenRes.current);
      setToasts((prev) => [...fresh, ...prev].slice(0, 6));
      playChime();
    }
  }, [orders, reservations]);

  // Auto-dismiss
  useEffect(() => {
    if (toasts.length === 0) return;
    const timers = toasts.map((t) =>
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((x) => x.id !== t.id));
      }, TOAST_TTL - (Date.now() - t.ts))
    );
    return () => timers.forEach((id) => window.clearTimeout(id));
  }, [toasts]);

  function dismiss(id: string) {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }

  if (toasts.length === 0) return null;

  return (
    <div className="fixed top-4 right-4 z-50 flex flex-col gap-2 max-w-sm w-[min(22rem,calc(100vw-2rem))]">
      {toasts.map((t) => {
        const Icon = t.kind === "order" ? ClipboardList : CalendarRange;
        return (
          <div
            key={t.id}
            className="relative bg-cocoa-700 text-cream-50 border-l-4 border-terra-500 shadow-2xl shadow-cocoa-700/40 animate-fade-up"
          >
            <Link href={t.href} onClick={() => dismiss(t.id)} className="block p-4 pr-10">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-7 w-7 items-center justify-center bg-terra-500 text-cream-50">
                  <Icon className="h-3.5 w-3.5" />
                </span>
                <div className="flex-1 min-w-0">
                  <p className="font-mono text-[0.6rem] uppercase tracking-[0.22em] text-cream-50/60">{t.title}</p>
                  <p className="font-display text-lg leading-tight tracking-tight truncate">{t.code}</p>
                </div>
              </div>
              <p className="mt-2 text-sm text-cream-50/80 leading-snug">{t.body}</p>
            </Link>
            <button
              onClick={() => dismiss(t.id)}
              aria-label="Dismiss"
              className="absolute top-2 right-2 text-cream-50/60 hover:text-cream-50 p-1"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
