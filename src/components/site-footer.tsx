"use client";

import { usePathname } from "next/navigation";
import { useLocale } from "@/lib/i18n";

export function SiteFooter() {
  const { t } = useLocale();
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;

  return (
    <footer className="border-t border-cocoa-600/10 bg-cream-100 mt-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 py-14 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-7 w-7 items-center justify-center bg-cocoa-600 text-cream-50 font-display text-lg leading-none">W</span>
            <span className="font-display text-xl tracking-tight">Warteg<span className="text-terra-500">·</span>Aachen</span>
          </div>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-cocoa-500">
            {t("story.body")}
          </p>
        </div>

        <div>
          <p className="font-mono text-[0.65rem] uppercase tracking-[0.22em] text-cocoa-500/60">{t("hero.address").split(",")[0]}</p>
          <p className="mt-3 font-display text-base leading-snug">
            Alexianergraben 47<br />
            52062 Aachen<br />
            Deutschland
          </p>
        </div>

        <div>
          <p className="font-mono text-[0.65rem] uppercase tracking-[0.22em] text-cocoa-500/60">{t("hero.hours")}</p>
          <p className="mt-3 font-display text-base leading-snug">
            Mo – Fr · 11.00 – 21.00<br />
            Sa · 12.00 – 22.00<br />
            So · 12.00 – 20.00
          </p>
        </div>
      </div>

      <div className="border-t border-cocoa-600/10">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 h-14 flex items-center justify-between text-[0.7rem] font-mono uppercase tracking-[0.18em] text-cocoa-500/60">
          <span>© {new Date().getFullYear()} Warteg Aachen</span>
          <span>★ 4.7 / 346</span>
        </div>
      </div>
    </footer>
  );
}
