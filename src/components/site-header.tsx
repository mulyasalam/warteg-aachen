"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLocale } from "@/lib/i18n";
import { LanguageToggle } from "./language-toggle";
import { useStore } from "@/lib/store";
import { ShoppingBag } from "lucide-react";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const { t } = useLocale();
  const { cart } = useStore();
  const pathname = usePathname();
  const itemCount = cart.reduce((s, c) => s + c.quantity, 0);
  const onAdmin = pathname?.startsWith("/admin");

  if (onAdmin) return null;

  const navClass = (href: string) =>
    cn(
      "font-mono text-[0.7rem] uppercase tracking-[0.22em] transition-colors",
      pathname === href ? "text-cocoa-600" : "text-cocoa-500/60 hover:text-cocoa-600"
    );

  return (
    <header className="sticky top-0 z-40 bg-cream-50/85 backdrop-blur-md border-b border-cocoa-600/10">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 h-16 flex items-center justify-between gap-6">
        <Link href="/" className="flex items-center gap-2.5 group">
          <span className="inline-flex h-7 w-7 items-center justify-center bg-cocoa-600 text-cream-50 font-display text-lg leading-none group-hover:bg-terra-500 transition-colors">
            W
          </span>
          <span className="font-display text-lg tracking-tight">Warteg<span className="text-terra-500">·</span>Aachen</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          <Link href="/menu" className={navClass("/menu")}>{t("nav.menu")}</Link>
          <Link href="/reservation" className={navClass("/reservation")}>{t("nav.reserve")}</Link>
          <Link href="/reservation/track" className={navClass("/reservation/track")}>{t("nav.track")}</Link>
        </nav>

        <div className="flex items-center gap-4">
          <LanguageToggle />
          <Link
            href="/order"
            className="relative inline-flex h-9 w-9 items-center justify-center bg-cocoa-600 text-cream-50 hover:bg-terra-500 transition-colors"
            aria-label={t("menu.cart")}
          >
            <ShoppingBag className="h-4 w-4" />
            {itemCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-turmeric-500 px-1 font-mono text-[0.6rem] text-cocoa-700">
                {itemCount}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
}
