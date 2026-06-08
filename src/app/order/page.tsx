"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useLocale } from "@/lib/i18n";
import { useStore } from "@/lib/store";
import { MenuImage } from "@/components/menu-image";
import { formatEUR } from "@/lib/utils";
import { pickName } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft, Minus, Plus, Trash2, UtensilsCrossed, ShoppingBasket } from "lucide-react";

export default function OrderPage() {
  const { t, locale } = useLocale();
  const { menu, cart, addToCart, decFromCart, removeFromCart, clearCart, createOrder } = useStore();
  const router = useRouter();

  const [mode, setMode] = useState<"DINE_IN" | "TAKEAWAY">("DINE_IN");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [table, setTable] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const lines = cart
    .map((c) => {
      const m = menu.find((x) => x.id === c.menuId);
      return m ? { ...m, quantity: c.quantity } : null;
    })
    .filter(Boolean) as ((typeof menu)[number] & { quantity: number })[];

  const subtotal = lines.reduce((s, l) => s + Number(l.price) * l.quantity, 0);

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (lines.length === 0 || submitting) return;
    setSubmitting(true);
    setErr(null);
    try {
      const order = await createOrder({
        customerName: name.trim() || "Tamu",
        serviceMode: mode,
        tableNumber: mode === "DINE_IN" ? table : undefined,
        phoneNumber: phone || undefined,
        items: lines.map((l) => ({ menuId: l.id, quantity: l.quantity })),
      });
      clearCart();
      router.push(`/order/success/${order.id}`);
    } catch (e: any) {
      setErr(e?.message ?? "Failed to submit order");
    } finally {
      setSubmitting(false);
    }
  }

  if (lines.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-24 text-center">
        <ShoppingBasket className="h-10 w-10 mx-auto text-cocoa-500/40" />
        <h1 className="mt-6 font-display text-4xl tracking-tight">{t("cart.title")}</h1>
        <p className="mt-3 text-cocoa-500">{t("menu.empty")}</p>
        <Button asChild className="mt-8"><Link href="/menu">{t("nav.menu")}</Link></Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-6 lg:px-10 py-12 lg:py-20">
      <Link href="/menu" className="inline-flex items-center gap-2 text-cocoa-500 hover:text-cocoa-600 font-mono text-[0.7rem] uppercase tracking-[0.22em]">
        <ArrowLeft className="h-3.5 w-3.5" /> {t("nav.menu")}
      </Link>

      <div className="grid lg:grid-cols-12 gap-12 mt-6">
        <section className="lg:col-span-7">
          <p className="font-mono text-[0.7rem] uppercase tracking-[0.25em] text-cocoa-500/70">— 01 · {t("cart.title")}</p>
          <h1 className="mt-3 font-display font-light text-balance text-[clamp(2.2rem,4.5vw,3.5rem)] leading-[1.04] tracking-tight">
            {t("cart.title")}
          </h1>

          <ul className="mt-10 divide-y divide-cocoa-600/10 border-y border-cocoa-600/10">
            {lines.map((l) => (
              <li key={l.id} className="grid grid-cols-12 gap-4 py-5 items-center">
                <div className="col-span-3 sm:col-span-2 relative aspect-square overflow-hidden">
                  <MenuImage
                    src={l.imageUrl ?? ""}
                    alt={pickName(l, locale)}
                    name={pickName(l, "en")}
                    category={l.category as any}
                    sizes="80px"
                    className="object-cover"
                  />
                </div>
                <div className="col-span-5 sm:col-span-6">
                  <p className="font-display text-lg leading-tight">{pickName(l, locale)}</p>
                  <p className="mt-1 font-mono text-xs text-cocoa-500">{formatEUR(Number(l.price))}</p>
                </div>
                <div className="col-span-4 sm:col-span-4 flex items-center justify-end gap-3">
                  <div className="inline-flex items-center border border-cocoa-600/25">
                    <button onClick={() => decFromCart(l.id)} className="h-9 w-9 inline-flex items-center justify-center hover:bg-cream-200">
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="w-8 text-center font-mono text-sm">{l.quantity}</span>
                    <button onClick={() => addToCart(l.id)} className="h-9 w-9 inline-flex items-center justify-center bg-cocoa-600 text-cream-50 hover:bg-terra-500">
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <button onClick={() => removeFromCart(l.id)} className="text-cocoa-500/60 hover:text-terra-500">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="lg:col-span-5">
          <div className="lg:sticky lg:top-24 bg-cream-100 border border-cocoa-600/15 p-8">
            <p className="font-mono text-[0.7rem] uppercase tracking-[0.25em] text-cocoa-500/70">— 02 · {t("checkout.title")}</p>
            <h2 className="mt-3 font-display text-3xl tracking-tight">{t("checkout.title")}</h2>

            <form onSubmit={submit} className="mt-8 space-y-6">
              <div>
                <Label>{t("checkout.mode")}</Label>
                <div className="mt-3 grid grid-cols-2 gap-px bg-cocoa-600/10">
                  <button
                    type="button"
                    onClick={() => setMode("DINE_IN")}
                    className={`flex flex-col items-center gap-2 p-4 transition ${
                      mode === "DINE_IN" ? "bg-cocoa-600 text-cream-50" : "bg-cream-50 hover:bg-cream-200"
                    }`}
                  >
                    <UtensilsCrossed className="h-5 w-5" />
                    <span className="font-mono text-[0.7rem] uppercase tracking-[0.18em]">{t("checkout.dinein")}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setMode("TAKEAWAY")}
                    className={`flex flex-col items-center gap-2 p-4 transition ${
                      mode === "TAKEAWAY" ? "bg-cocoa-600 text-cream-50" : "bg-cream-50 hover:bg-cream-200"
                    }`}
                  >
                    <ShoppingBasket className="h-5 w-5" />
                    <span className="font-mono text-[0.7rem] uppercase tracking-[0.18em]">{t("checkout.takeaway")}</span>
                  </button>
                </div>
              </div>

              <div>
                <Label htmlFor="name">{t("checkout.name")}</Label>
                <Input id="name" required value={name} onChange={(e) => setName(e.target.value)} placeholder="Budi Hartono" />
              </div>

              {mode === "DINE_IN" ? (
                <div>
                  <Label htmlFor="table">{t("checkout.table")}</Label>
                  <Input id="table" required value={table} onChange={(e) => setTable(e.target.value)} placeholder="A12" />
                </div>
              ) : (
                <div>
                  <Label htmlFor="phone">{t("checkout.phone")}</Label>
                  <Input id="phone" required value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+49 …" />
                </div>
              )}

              <div className="border-t border-cocoa-600/15 pt-5 flex items-baseline justify-between">
                <span className="font-mono text-[0.7rem] uppercase tracking-[0.22em] text-cocoa-500/70">{t("cart.subtotal")}</span>
                <span className="font-display text-3xl tracking-tight">{formatEUR(subtotal)}</span>
              </div>

              {err && <p className="font-mono text-xs text-terra-500">{err}</p>}

              <Button type="submit" size="lg" className="w-full" disabled={submitting}>
                {submitting ? "…" : t("checkout.submit")}
              </Button>
            </form>
          </div>
        </section>
      </div>
    </div>
  );
}
