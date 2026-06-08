"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { useLocale } from "@/lib/i18n";
import { useSession, signOut } from "@/lib/auth-client";
import { LanguageToggle } from "@/components/language-toggle";
import { AdminNotifications } from "@/components/admin/notifications";
import { cn } from "@/lib/utils";
import { LayoutDashboard, UtensilsCrossed, ClipboardList, CalendarRange, LogOut } from "lucide-react";

const links = [
  { href: "/admin", label: "admin.dash", icon: LayoutDashboard, exact: true },
  { href: "/admin/menu", label: "admin.menus", icon: UtensilsCrossed },
  { href: "/admin/orders", label: "admin.orders", icon: ClipboardList },
  { href: "/admin/reservations", label: "admin.reservations", icon: CalendarRange },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { t } = useLocale();
  const { data: session, isPending } = useSession();

  useEffect(() => {
    if (!isPending && !session?.user && pathname !== "/admin/login") {
      router.replace("/admin/login");
    }
  }, [session, isPending, pathname, router]);

  if (pathname === "/admin/login") return <>{children}</>;
  if (isPending) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cream-50">
        <p className="font-mono text-[0.7rem] uppercase tracking-[0.22em] text-cocoa-500/60">Loading…</p>
      </div>
    );
  }
  if (!session?.user) return null;

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-[260px_1fr] bg-cocoa-700 text-cream-100">
      <aside className="lg:sticky lg:top-0 lg:h-screen bg-cocoa-700 border-r border-cream-100/10 flex flex-col">
        <div className="p-6 border-b border-cream-100/10 flex items-center gap-2.5">
          <span className="inline-flex h-8 w-8 items-center justify-center bg-terra-500 text-cream-50 font-display text-lg leading-none">W</span>
          <div>
            <p className="font-display text-lg leading-none">Warteg</p>
            <p className="font-mono text-[0.6rem] uppercase tracking-[0.22em] text-cream-100/50 mt-0.5">{t("admin.title")}</p>
          </div>
        </div>

        <nav className="p-4 flex-1 space-y-1">
          {links.map((l) => {
            const Icon = l.icon;
            const active = l.exact ? pathname === l.href : pathname?.startsWith(l.href);
            return (
              <Link
                key={l.href}
                href={l.href}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 transition-colors font-mono text-[0.7rem] uppercase tracking-[0.18em]",
                  active ? "bg-terra-500 text-cream-50" : "text-cream-100/60 hover:bg-cocoa-600 hover:text-cream-100"
                )}
              >
                <Icon className="h-4 w-4" />
                {t(l.label as any)}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-cream-100/10 space-y-3">
          <p className="font-mono text-[0.6rem] uppercase tracking-[0.18em] text-cream-100/40 truncate">
            {session.user.email}
          </p>
          <LanguageToggle tone="light" />
          <button
            onClick={async () => {
              await signOut();
              router.push("/");
            }}
            className="w-full flex items-center gap-3 px-4 py-3 font-mono text-[0.7rem] uppercase tracking-[0.18em] text-cream-100/60 hover:bg-cocoa-600 hover:text-cream-100 transition"
          >
            <LogOut className="h-4 w-4" />
            {t("admin.logout")}
          </button>
        </div>
      </aside>

      <div className="bg-cream-50 text-cocoa-600 min-h-screen">{children}</div>
      <AdminNotifications />
    </div>
  );
}
