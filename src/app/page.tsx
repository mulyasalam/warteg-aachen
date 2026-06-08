"use client";

import Link from "next/link";
import Image from "next/image";
import { useLocale } from "@/lib/i18n";
import { useStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MenuImage } from "@/components/menu-image";
import { formatEUR } from "@/lib/utils";
import { pickName, pickDescription } from "@/lib/types";
import { ArrowUpRight, Clock, MapPin, Star, Flame } from "lucide-react";

export default function LandingPage() {
  const { t, locale } = useLocale();
  const { menu } = useStore();
  const featured = menu.filter((m) => m.isFeatured && m.isAvailable).slice(0, 5);

  return (
    <div className="text-cocoa-600">
      {/* ───── HERO ───── */}
      <section className="relative overflow-hidden border-b border-cocoa-600/10">
        <div className="absolute inset-0 dot-grid opacity-30 pointer-events-none" />
        <div className="mx-auto max-w-7xl px-6 lg:px-10 pt-12 lg:pt-20 pb-16 lg:pb-24 grid lg:grid-cols-12 gap-10 lg:gap-6 relative">
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div className="flex items-center gap-3 animate-fade-up [animation-delay:50ms] opacity-0">
              <span className="inline-block h-2 w-2 rounded-full bg-terra-500 pulse-ring" />
              <span className="font-mono text-[0.7rem] uppercase tracking-[0.25em] text-cocoa-500">
                {t("hero.eyebrow")}
              </span>
            </div>

            <h1 className="mt-10 font-display font-light leading-[0.95] text-balance text-[clamp(2.8rem,7vw,5.8rem)] tracking-[-0.025em] animate-fade-up [animation-delay:150ms] opacity-0">
              {t("hero.title").split(" ").slice(0, -2).join(" ")}{" "}
              <em className="italic text-terra-500 font-normal" style={{ fontVariationSettings: '"SOFT" 100, "WONK" 1' }}>
                {t("hero.title").split(" ").slice(-2).join(" ")}
              </em>
            </h1>

            <p className="mt-6 max-w-xl text-base lg:text-lg leading-relaxed text-cocoa-500 animate-fade-up [animation-delay:300ms] opacity-0">
              {t("hero.body")}
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-3 animate-fade-up [animation-delay:450ms] opacity-0">
              <Button asChild size="lg" variant="primary">
                <Link href="/menu">
                  {t("hero.cta.order")} <ArrowUpRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/reservation">{t("hero.cta.reserve")}</Link>
              </Button>
            </div>

            <div className="mt-14 grid grid-cols-2 lg:grid-cols-3 gap-y-6 gap-x-8 border-t border-cocoa-600/15 pt-8 animate-fade-up [animation-delay:600ms] opacity-0">
              <div>
                <div className="flex items-baseline gap-2">
                  <span className="font-display text-4xl tracking-tight">4.7</span>
                  <Star className="h-4 w-4 fill-turmeric-500 text-turmeric-500" />
                </div>
                <p className="mt-1 font-mono text-[0.65rem] uppercase tracking-[0.18em] text-cocoa-500/70">
                  346 {t("hero.rating")}
                </p>
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-terra-500" />
                  <span className="font-display text-lg leading-none">Aachen</span>
                </div>
                <p className="mt-1 font-mono text-[0.65rem] uppercase tracking-[0.18em] text-cocoa-500/70 leading-snug">
                  Alexianergraben 47
                </p>
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-sage-500" />
                  <span className="font-display text-lg leading-none">{t("hero.open")}</span>
                </div>
                <p className="mt-1 font-mono text-[0.65rem] uppercase tracking-[0.18em] text-cocoa-500/70">
                  {t("hero.hours")}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative h-[420px] lg:h-[640px]">
            <div className="absolute -top-2 right-6 lg:right-10 w-[64%] aspect-[3/4] overflow-hidden border border-cocoa-600/15 shadow-2xl shadow-cocoa-700/15 animate-fade-up [animation-delay:200ms] opacity-0">
              <Image
                src="https://images.unsplash.com/photo-1626804475297-41608ea09aeb?auto=format&fit=crop&w=900&q=70"
                alt="Iga Bakar"
                fill
                className="object-cover animate-slow-pan"
                sizes="(min-width: 1024px) 30vw, 60vw"
                priority
              />
            </div>
            <div className="absolute top-[35%] left-0 w-[58%] aspect-[4/5] overflow-hidden border border-cocoa-600/15 shadow-xl shadow-cocoa-700/10 animate-fade-up [animation-delay:350ms] opacity-0">
              <Image
                src="https://images.unsplash.com/photo-1609501676725-7186f017a4b7?auto=format&fit=crop&w=800&q=70"
                alt="Nasi Goreng"
                fill
                className="object-cover animate-slow-pan"
                sizes="(min-width: 1024px) 25vw, 50vw"
              />
            </div>
            <div className="absolute bottom-2 right-2 lg:bottom-8 lg:right-6 bg-cream-50 border border-cocoa-600/20 px-5 py-4 shadow-xl shadow-cocoa-700/10 max-w-[14rem] animate-fade-up [animation-delay:500ms] opacity-0">
              <div className="flex items-center gap-2">
                <Flame className="h-4 w-4 text-terra-500" />
                <span className="font-mono text-[0.65rem] uppercase tracking-[0.22em] text-cocoa-500/70">
                  {t("menu.featured")}
                </span>
              </div>
              <p className="mt-2 font-display text-lg leading-tight">
                {featured[0] ? pickName(featured[0], locale) : "Nasi Iga Bakar"}
              </p>
              <p className="mt-2 font-mono text-xs text-cocoa-500">
                {featured[0] ? formatEUR(Number(featured[0].price)) : formatEUR(14.5)}
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-cocoa-600/10 bg-cocoa-600 text-cream-100 overflow-hidden">
          <div className="flex gap-12 animate-marquee whitespace-nowrap py-3.5 font-mono text-[0.7rem] uppercase tracking-[0.3em]">
            {Array.from({ length: 2 }).map((_, i) => (
              <div key={i} className="flex items-center gap-12 shrink-0">
                <span>Selamat Datang</span><span className="text-terra-400">✦</span>
                <span>Willkommen in Aachen</span><span className="text-terra-400">✦</span>
                <span>Open Daily 11 – 21</span><span className="text-terra-400">✦</span>
                <span>Dine in · Take Away</span><span className="text-terra-400">✦</span>
                <span>★ 4.7 / 346 Reviews</span><span className="text-terra-400">✦</span>
                <span>Halal Friendly</span><span className="text-terra-400">✦</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───── FEATURED ───── */}
      <section className="mx-auto max-w-7xl px-6 lg:px-10 py-20 lg:py-28">
        <div className="flex items-end justify-between gap-8 flex-wrap mb-12">
          <div className="max-w-2xl">
            <p className="font-mono text-[0.7rem] uppercase tracking-[0.25em] text-cocoa-500/70">
              {t("featured.eyebrow")}
            </p>
            <h2 className="mt-4 font-display font-light text-balance text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.05] tracking-tight">
              {t("featured.title")}
            </h2>
          </div>
          <Link href="/menu" className="group flex items-center gap-2 font-mono text-[0.7rem] uppercase tracking-[0.22em] text-cocoa-600 hover:text-terra-500 transition-colors">
            {t("featured.cta")}
            <ArrowUpRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
        </div>

        {featured.length === 0 ? (
          <p className="text-sm text-cocoa-500/70">—</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-px bg-cocoa-600/10">
            {featured.map((item, idx) => (
              <article key={item.id} className="group relative bg-cream-50 flex flex-col">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <MenuImage
                    src={item.imageUrl ?? ""}
                    alt={pickName(item, locale)}
                    name={pickName(item, "en")}
                    category={item.category as any}
                    sizes="(min-width: 1024px) 20vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="font-mono text-[0.6rem] uppercase tracking-[0.22em] bg-cream-50 text-cocoa-600 px-2 py-1">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <h3 className="font-display text-xl leading-snug">{pickName(item, locale)}</h3>
                  <p className="mt-2 text-sm text-cocoa-500 line-clamp-2 flex-1">
                    {pickDescription(item, locale)}
                  </p>
                  <div className="mt-4 flex items-center justify-between border-t border-cocoa-600/10 pt-3">
                    <span className="font-mono text-sm">{formatEUR(Number(item.price))}</span>
                    <ArrowUpRight className="h-4 w-4 text-cocoa-500 group-hover:text-terra-500 transition-colors" />
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* ───── STORY ───── */}
      <section className="relative overflow-hidden border-t border-cocoa-600/10 bg-cocoa-600 text-cream-100 grain">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 py-24 lg:py-32 grid lg:grid-cols-12 gap-12 relative">
          <div className="lg:col-span-5 relative">
            <div className="relative aspect-[4/5] overflow-hidden border border-cream-100/20">
              <Image
                src="https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=900&q=70"
                alt="Kitchen"
                fill
                sizes="(min-width: 1024px) 40vw, 90vw"
                className="object-cover animate-slow-pan"
              />
            </div>
            <div className="absolute -bottom-4 -right-4 bg-turmeric-500 text-cocoa-700 px-5 py-3 font-mono text-[0.7rem] uppercase tracking-[0.2em]">
              Since 2019
            </div>
          </div>

          <div className="lg:col-span-7 lg:pl-12 flex flex-col justify-center">
            <p className="font-mono text-[0.7rem] uppercase tracking-[0.25em] text-turmeric-400">
              {t("story.eyebrow")}
            </p>
            <h2 className="mt-5 font-display font-light text-balance text-[clamp(2.2rem,5vw,4rem)] leading-[1.04] tracking-tight">
              {t("story.title")}
            </h2>
            <p className="mt-7 max-w-xl text-base lg:text-lg leading-relaxed text-cream-200/80">
              {t("story.body")}
            </p>

            <div className="mt-12 grid grid-cols-3 gap-6 border-t border-cream-100/20 pt-8 max-w-xl">
              <div>
                <p className="font-display text-3xl">7</p>
                <p className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-cream-200/60 mt-1">Tahun di Aachen</p>
              </div>
              <div>
                <p className="font-display text-3xl">38+</p>
                <p className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-cream-200/60 mt-1">Resep harian</p>
              </div>
              <div>
                <p className="font-display text-3xl">12k</p>
                <p className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-cream-200/60 mt-1">Porsi disajikan</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ───── CTA ───── */}
      <section className="mx-auto max-w-7xl px-6 lg:px-10 py-24 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-px bg-cocoa-600/10 border border-cocoa-600/10">
          <Link href="/menu" className="group relative bg-cream-50 p-10 lg:p-14 hover:bg-cream-100 transition-colors">
            <Badge variant="outline" className="mb-6">01 · Order</Badge>
            <h3 className="font-display font-light text-balance text-[clamp(1.8rem,3vw,2.6rem)] leading-tight tracking-tight">
              {t("hero.cta.order")}
            </h3>
            <p className="mt-3 text-cocoa-500 max-w-md">{t("menu.subtitle")}</p>
            <ArrowUpRight className="absolute bottom-10 right-10 h-7 w-7 text-cocoa-600 group-hover:text-terra-500 group-hover:rotate-12 transition-all" />
          </Link>
          <Link href="/reservation" className="group relative bg-terra-500 text-cream-50 p-10 lg:p-14 hover:bg-terra-600 transition-colors">
            <Badge variant="soft" className="mb-6 bg-cream-50 text-cocoa-600">02 · Reserve</Badge>
            <h3 className="font-display font-light text-balance text-[clamp(1.8rem,3vw,2.6rem)] leading-tight tracking-tight">
              {t("hero.cta.reserve")}
            </h3>
            <p className="mt-3 text-cream-100/80 max-w-md">{t("reserve.subtitle")}</p>
            <ArrowUpRight className="absolute bottom-10 right-10 h-7 w-7 text-cream-50 group-hover:rotate-12 transition-all" />
          </Link>
        </div>
      </section>
    </div>
  );
}
