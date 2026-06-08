"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { useLocale } from "@/lib/i18n";
import { useStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function ReservationPage() {
  const { t } = useLocale();
  const { createReservation } = useStore();
  const router = useRouter();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [guests, setGuests] = useState(2);
  const [submitting, setSubmitting] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setErr(null);
    try {
      const r = await createReservation({
        customerName: name,
        phoneNumber: phone,
        reservationDate: date,
        reservationTime: time,
        numberOfPeople: guests,
      });
      router.push(`/reservation/success/${r.id}`);
    } catch (e: any) {
      setErr(e?.message ?? "Failed");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto max-w-7xl px-6 lg:px-10 py-16 lg:py-24 grid lg:grid-cols-12 gap-12 items-start">
      <header className="lg:col-span-5 lg:sticky lg:top-24">
        <p className="font-mono text-[0.7rem] uppercase tracking-[0.25em] text-cocoa-500/70">— Reservierung</p>
        <h1 className="mt-4 font-display font-light text-balance text-[clamp(2.5rem,5.5vw,4.5rem)] leading-[1.02] tracking-tight">
          {t("reserve.title")}
        </h1>
        <p className="mt-5 text-cocoa-500 text-lg max-w-md">{t("reserve.subtitle")}</p>

        <div className="mt-10 wave-divider h-2" />

        <ul className="mt-8 space-y-3 font-mono text-[0.7rem] uppercase tracking-[0.2em] text-cocoa-500">
          <li>★ 4.7 / 346 Gäste</li>
          <li>11.00 – 21.00 Uhr · Mo–Fr</li>
          <li>Alexianergraben 47, 52062 Aachen</li>
        </ul>
      </header>

      <form onSubmit={submit} className="lg:col-span-7 bg-cream-100 border border-cocoa-600/15 p-8 lg:p-12 space-y-8">
        <div className="grid sm:grid-cols-2 gap-6">
          <div>
            <Label htmlFor="r-name">{t("checkout.name")}</Label>
            <Input id="r-name" required value={name} onChange={(e) => setName(e.target.value)} placeholder="Ayu Kartika" />
          </div>
          <div>
            <Label htmlFor="r-phone">{t("checkout.phone")}</Label>
            <Input id="r-phone" required value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+49 …" />
          </div>
        </div>

        <div className="grid sm:grid-cols-3 gap-6">
          <div>
            <Label htmlFor="r-date">{t("reserve.date")}</Label>
            <Input id="r-date" type="date" required value={date} onChange={(e) => setDate(e.target.value)} />
          </div>
          <div>
            <Label htmlFor="r-time">{t("reserve.time")}</Label>
            <Input id="r-time" type="time" required value={time} onChange={(e) => setTime(e.target.value)} />
          </div>
          <div>
            <Label htmlFor="r-guests">{t("reserve.guests")}</Label>
            <div className="mt-3 flex items-center gap-3">
              <button type="button" onClick={() => setGuests((g) => Math.max(1, g - 1))} className="h-10 w-10 border border-cocoa-600/25 hover:bg-cream-200">−</button>
              <span className="font-display text-3xl w-10 text-center">{guests}</span>
              <button type="button" onClick={() => setGuests((g) => g + 1)} className="h-10 w-10 bg-cocoa-600 text-cream-50 hover:bg-terra-500">+</button>
            </div>
          </div>
        </div>

        {err && <p className="font-mono text-xs text-terra-500">{err}</p>}

        <Button type="submit" size="lg" variant="terra" className="w-full sm:w-auto" disabled={submitting}>
          {submitting ? "…" : t("reserve.submit")}
        </Button>
      </form>
    </div>
  );
}
