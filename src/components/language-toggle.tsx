"use client";

import { useLocale, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const flags: { code: Locale; label: string }[] = [
  { code: "id", label: "ID" },
  { code: "de", label: "DE" },
  { code: "en", label: "EN" },
];

export function LanguageToggle({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const { locale, setLocale } = useLocale();
  return (
    <div
      className={cn(
        "inline-flex items-center gap-0 border font-mono text-[0.65rem] tracking-[0.18em]",
        tone === "light"
          ? "border-cream-50/40 text-cream-50"
          : "border-cocoa-600/25 text-cocoa-600"
      )}
    >
      {flags.map((f, idx) => (
        <button
          key={f.code}
          onClick={() => setLocale(f.code)}
          className={cn(
            "h-8 px-3 transition-colors uppercase",
            idx !== 0 &&
              (tone === "light" ? "border-l border-cream-50/40" : "border-l border-cocoa-600/25"),
            locale === f.code
              ? tone === "light"
                ? "bg-cream-50 text-cocoa-700"
                : "bg-cocoa-600 text-cream-50"
              : "hover:bg-cream-200/40"
          )}
          aria-label={f.label}
        >
          {f.label}
        </button>
      ))}
    </div>
  );
}
