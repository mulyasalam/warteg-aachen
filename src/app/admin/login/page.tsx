"use client";

import { FormEvent, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useLocale } from "@/lib/i18n";
import { signIn, useSession } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function AdminLoginPage() {
  const { t } = useLocale();
  const { data: session, isPending } = useSession();
  const router = useRouter();
  const [email, setEmail] = useState("admin@warteg.de");
  const [password, setPassword] = useState("warteg123");
  const [err, setErr] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!isPending && session?.user) router.replace("/admin");
  }, [session, isPending, router]);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setErr("");
    const res = await signIn.email({ email, password });
    setSubmitting(false);
    if (res.error) {
      setErr(res.error.message ?? "Invalid credentials");
      return;
    }
    router.push("/admin");
  }

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-cream-50">
      <div className="hidden lg:flex flex-col justify-between bg-cocoa-700 text-cream-50 p-12 relative grain overflow-hidden">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="inline-flex h-8 w-8 items-center justify-center bg-terra-500 font-display text-lg leading-none">W</span>
          <span className="font-display text-xl tracking-tight">Warteg<span className="text-terra-400">·</span>Aachen</span>
        </Link>

        <div>
          <p className="font-mono text-[0.7rem] uppercase tracking-[0.25em] text-turmeric-400">— {t("admin.title")}</p>
          <h2 className="mt-5 font-display font-light text-[clamp(2.4rem,4.5vw,4rem)] leading-[1.04] tracking-tight">
            Setiap pesanan,<br />satu panel.
          </h2>
          <p className="mt-5 text-cream-100/70 max-w-md">
            Kelola menu harian, pesanan masuk, dan reservasi dari satu tempat — dibuat untuk staf yang sibuk.
          </p>
        </div>

        <p className="font-mono text-[0.65rem] uppercase tracking-[0.22em] text-cream-100/40">
          Demo: admin@warteg.de / warteg123
        </p>
      </div>

      <div className="flex items-center justify-center p-8">
        <form onSubmit={submit} className="w-full max-w-sm space-y-7">
          <div>
            <p className="font-mono text-[0.7rem] uppercase tracking-[0.25em] text-cocoa-500/70">— Sign in</p>
            <h1 className="mt-3 font-display text-4xl tracking-tight">{t("admin.login")}</h1>
          </div>

          <div>
            <Label htmlFor="a-email">{t("admin.email")}</Label>
            <Input id="a-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>

          <div>
            <Label htmlFor="a-pass">{t("admin.password")}</Label>
            <Input id="a-pass" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>

          {err && <p className="font-mono text-xs text-terra-500">{err}</p>}

          <Button type="submit" size="lg" className="w-full" disabled={submitting}>
            {submitting ? "…" : t("admin.signin")}
          </Button>

          <Link href="/" className="block text-center font-mono text-[0.65rem] uppercase tracking-[0.22em] text-cocoa-500/60 hover:text-cocoa-600">
            ← Back to site
          </Link>
        </form>
      </div>
    </div>
  );
}
