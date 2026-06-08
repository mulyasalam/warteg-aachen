"use client";

import { useState } from "react";
import Link from "next/link";
import { useLocale } from "@/lib/i18n";
import { useStore } from "@/lib/store";
import { MenuImage } from "@/components/menu-image";
import { formatEUR } from "@/lib/utils";
import { pickName, pickDescription } from "@/lib/types";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, Minus, Sparkles, ShoppingBag } from "lucide-react";

const cats = ["all", "featured", "rice", "noodle", "side", "drink"] as const;

export default function MenuPage() {
  const { t, locale } = useLocale();
  const { menu, menuLoading, cart, addToCart, decFromCart } = useStore();
  const [cat, setCat] = useState<(typeof cats)[number]>("all");

  const totalQty = cart.reduce((s, c) => s + c.quantity, 0);
  const subtotal = cart.reduce((s, c) => {
    const m = menu.find((x) => x.id === c.menuId);
    return s + (m ? Number(m.price) * c.quantity : 0);
  }, 0);

  const filtered = menu.filter((m) => {
    if (cat === "all") return true;
    if (cat === "featured") return m.isFeatured;
    return m.category === cat;
  });

  const qtyOf = (id: string) => cart.find((c) => c.menuId === id)?.quantity ?? 0;

  return (
    <div className="mx-auto max-w-7xl px-6 lg:px-10 py-12 lg:py-20 pb-32">
      <header className="flex flex-wrap items-end justify-between gap-6 mb-10">
        <div>
          <p className="font-mono text-[0.7rem] uppercase tracking-[0.25em] text-cocoa-500/70">
            — Karta · Speisekarte · Menu
          </p>
          <h1 className="mt-4 font-display font-light text-balance text-[clamp(2.5rem,5vw,4rem)] leading-[1.02] tracking-tight">
            {t("menu.title")}
          </h1>
          <p className="mt-3 text-cocoa-500 max-w-md">{t("menu.subtitle")}</p>
        </div>
        <Badge variant="outline" className="border-cocoa-600/30">
          <Sparkles className="h-3 w-3" /> {t("common.today")}
        </Badge>
      </header>

      <Tabs value={cat} onValueChange={(v) => setCat(v as any)} className="w-full">
        <TabsList className="flex flex-wrap">
          {cats.map((c) => (
            <TabsTrigger key={c} value={c}>
              {c === "all"
                ? t("menu.all")
                : c === "featured"
                ? t("menu.featured")
                : c === "rice"
                ? "Rice · Reis"
                : c === "noodle"
                ? "Noodle · Mie"
                : c === "side"
                ? "Side · Lauk"
                : "Drink · Minuman"}
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value={cat}>
          {menuLoading && filtered.length === 0 ? (
            <p className="py-16 text-center text-cocoa-500/60 font-mono text-[0.7rem] uppercase tracking-[0.22em]">Lade …</p>
          ) : (
            <ul className="divide-y divide-cocoa-600/10 border-y border-cocoa-600/10">
              {filtered.map((item, idx) => {
                const q = qtyOf(item.id);
                return (
                  <li key={item.id} className="group grid grid-cols-12 gap-4 lg:gap-8 py-7 lg:py-9 items-start">
                    <div className="col-span-1 hidden lg:block font-mono text-[0.65rem] uppercase tracking-[0.18em] text-cocoa-500/60 pt-2">
                      {String(idx + 1).padStart(2, "0")}
                    </div>

                    <div className="col-span-4 lg:col-span-2 relative aspect-square overflow-hidden">
                      <MenuImage
                        src={item.imageUrl ?? ""}
                        alt={pickName(item, locale)}
                        name={pickName(item, "en")}
                        category={item.category as any}
                        sizes="(min-width: 1024px) 16vw, 33vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      {!item.isAvailable && (
                        <div className="absolute inset-0 bg-cocoa-700/60 flex items-center justify-center">
                          <span className="font-mono text-[0.6rem] uppercase tracking-[0.18em] text-cream-50">
                            {t("menu.unavailable")}
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="col-span-8 lg:col-span-6 flex flex-col">
                      <div className="flex items-center gap-2 flex-wrap mb-1.5">
                        {item.isFeatured && (
                          <Badge variant="terra">
                            <Sparkles className="h-2.5 w-2.5" /> {t("menu.featured")}
                          </Badge>
                        )}
                        <Badge variant="outline">{item.category}</Badge>
                      </div>
                      <h3 className="font-display text-2xl lg:text-3xl leading-tight tracking-tight">
                        {pickName(item, locale)}
                      </h3>
                      <p className="mt-2 text-sm lg:text-base text-cocoa-500 max-w-lg">
                        {pickDescription(item, locale)}
                      </p>
                    </div>

                    <div className="col-span-12 lg:col-span-3 flex lg:justify-end items-center gap-4 lg:pt-2">
                      <span className="font-mono text-base text-cocoa-600 lg:order-1 order-2">
                        {formatEUR(Number(item.price))}
                      </span>
                      {item.isAvailable && (
                        <div className="lg:order-2 order-1">
                          {q > 0 ? (
                            <div className="inline-flex items-center border border-cocoa-600/25">
                              <button onClick={() => decFromCart(item.id)} className="h-10 w-10 inline-flex items-center justify-center hover:bg-cream-200 transition">
                                <Minus className="h-3.5 w-3.5" />
                              </button>
                              <span className="w-8 text-center font-mono text-sm">{q}</span>
                              <button onClick={() => addToCart(item.id)} className="h-10 w-10 inline-flex items-center justify-center bg-cocoa-600 text-cream-50 hover:bg-terra-500 transition">
                                <Plus className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          ) : (
                            <Button size="sm" variant="primary" onClick={() => addToCart(item.id)}>
                              <Plus className="h-3.5 w-3.5" /> {t("menu.add")}
                            </Button>
                          )}
                        </div>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </TabsContent>
      </Tabs>

      {totalQty > 0 && (
        <div className="fixed bottom-6 left-6 right-6 z-30 mx-auto max-w-2xl">
          <Link
            href="/order"
            className="flex items-center justify-between gap-4 bg-cocoa-600 text-cream-50 px-5 py-4 shadow-2xl shadow-cocoa-700/30 hover:bg-terra-500 transition-colors"
          >
            <div className="flex items-center gap-3">
              <span className="inline-flex h-9 w-9 items-center justify-center bg-cream-50/15">
                <ShoppingBag className="h-4 w-4" />
              </span>
              <div>
                <p className="font-mono text-[0.6rem] uppercase tracking-[0.22em] text-cream-50/70">
                  {totalQty} item · {t("cart.subtotal")}
                </p>
                <p className="font-display text-lg leading-none mt-0.5">{formatEUR(subtotal)}</p>
              </div>
            </div>
            <span className="font-mono text-[0.7rem] uppercase tracking-[0.22em]">
              {t("cart.checkout")} →
            </span>
          </Link>
        </div>
      )}
    </div>
  );
}
