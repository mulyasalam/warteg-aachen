"use client";

import { useState, useRef, FormEvent } from "react";
import { MenuImage } from "@/components/menu-image";
import { useStore, MenuFormPayload } from "@/lib/store";
import { useLocale } from "@/lib/i18n";
import { formatEUR } from "@/lib/utils";
import { pickName } from "@/lib/types";
import type { MenuItem } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Sparkles, Eye, EyeOff, Plus, Pencil, Trash2, Upload, X } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

const CATEGORIES = ["rice", "noodle", "side", "drink"] as const;

const empty: MenuFormPayload = {
  name: "",
  nameTranslations: { id: "", de: "", en: "" },
  description: "",
  descriptionTranslations: { id: "", de: "", en: "" },
  price: 0,
  imageUrl: "",
  category: "rice",
  isAvailable: true,
  isFeatured: false,
};

export default function AdminMenuPage() {
  const { menu, toggleMenuFlag, createMenu, updateMenu, deleteMenu } = useStore();
  const { locale, t } = useLocale();
  const [filter, setFilter] = useState("");
  const [editing, setEditing] = useState<MenuItem | null>(null);
  const [creating, setCreating] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<MenuItem | null>(null);
  const [deleteErr, setDeleteErr] = useState<string | null>(null);

  const filtered = menu.filter((m) =>
    filter === "" ? true : pickName(m, "id").toLowerCase().includes(filter.toLowerCase())
  );

  async function handleDelete() {
    if (!deleteTarget) return;
    setDeleteErr(null);
    try {
      await deleteMenu(deleteTarget.id);
      setDeleteTarget(null);
    } catch (e: any) {
      setDeleteErr(e?.message ?? "Failed to delete");
    }
  }

  return (
    <div className="p-8 lg:p-12">
      <header className="flex flex-wrap items-end justify-between gap-4 border-b border-cocoa-600/15 pb-8">
        <div>
          <p className="font-mono text-[0.7rem] uppercase tracking-[0.25em] text-cocoa-500/70">— Catalog</p>
          <h1 className="mt-3 font-display font-light text-[clamp(2rem,3.5vw,3.2rem)] leading-tight tracking-tight">
            {t("admin.menus")}
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <input
            placeholder="Search…"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="h-11 px-4 border border-cocoa-600/20 bg-cream-50 font-mono text-sm w-full max-w-xs"
          />
          <Button onClick={() => setCreating(true)} variant="primary">
            <Plus className="h-4 w-4" /> Tambah Menu
          </Button>
        </div>
      </header>

      <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-cocoa-600/10 border border-cocoa-600/10">
        {filtered.map((m) => (
          <div key={m.id} className="bg-cream-50 p-5 flex gap-4">
            <div className="relative h-24 w-24 shrink-0 overflow-hidden">
              <MenuImage
                src={m.imageUrl ?? ""}
                alt={pickName(m, locale)}
                name={pickName(m, "en")}
                category={m.category as any}
                sizes="96px"
                className="object-cover"
              />
              {!m.isAvailable && <div className="absolute inset-0 bg-cocoa-700/50" />}
            </div>
            <div className="flex-1 flex flex-col min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                {m.isFeatured && (
                  <Badge variant="terra"><Sparkles className="h-2.5 w-2.5" /> Featured</Badge>
                )}
                <Badge variant="outline">{m.category}</Badge>
              </div>
              <h3 className="mt-2 font-display text-lg leading-tight truncate">{pickName(m, locale)}</h3>
              <p className="mt-auto font-mono text-sm">{formatEUR(Number(m.price))}</p>
            </div>
            <div className="flex flex-col gap-1">
              <button
                onClick={() => toggleMenuFlag(m.id, "isAvailable", !m.isAvailable)}
                title="Toggle availability"
                className={`h-9 w-9 inline-flex items-center justify-center border transition ${
                  m.isAvailable ? "border-sage-500/40 text-sage-500" : "border-terra-500/40 text-terra-500"
                }`}
              >
                {m.isAvailable ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
              </button>
              <button
                onClick={() => toggleMenuFlag(m.id, "isFeatured", !m.isFeatured)}
                title="Toggle featured"
                className={`h-9 w-9 inline-flex items-center justify-center border transition ${
                  m.isFeatured ? "bg-turmeric-500 text-cocoa-700 border-turmeric-500" : "border-cocoa-600/20 text-cocoa-500/60"
                }`}
              >
                <Sparkles className="h-4 w-4" />
              </button>
              <button
                onClick={() => setEditing(m)}
                title="Edit"
                className="h-9 w-9 inline-flex items-center justify-center border border-cocoa-600/20 text-cocoa-600 hover:bg-cocoa-600 hover:text-cream-50 transition"
              >
                <Pencil className="h-4 w-4" />
              </button>
              <button
                onClick={() => { setDeleteErr(null); setDeleteTarget(m); }}
                title="Delete"
                className="h-9 w-9 inline-flex items-center justify-center border border-terra-500/30 text-terra-500 hover:bg-terra-500 hover:text-cream-50 transition"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <p className="bg-cream-50 p-12 text-center text-cocoa-500/60 font-mono text-[0.7rem] uppercase tracking-[0.22em]">
            Tidak ada item.
          </p>
        )}
      </div>

      {/* Create dialog */}
      {creating && (
        <MenuFormDialog
          title="Tambah Menu Baru"
          description="Isi rincian menu dalam tiga bahasa."
          initial={empty}
          onClose={() => setCreating(false)}
          onSubmit={async (p) => {
            await createMenu(p);
            setCreating(false);
          }}
        />
      )}

      {/* Edit dialog */}
      {editing && (
        <MenuFormDialog
          title="Ubah Menu"
          description={pickName(editing, "id")}
          initial={fromMenuItem(editing)}
          onClose={() => setEditing(null)}
          onSubmit={async (p) => {
            await updateMenu(editing.id, p);
            setEditing(null);
          }}
        />
      )}

      {/* Delete confirm */}
      <Dialog open={!!deleteTarget} onOpenChange={(o) => !o && setDeleteTarget(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Hapus menu?</DialogTitle>
            <DialogDescription>
              {deleteTarget ? `"${pickName(deleteTarget, "id")}" akan dihapus permanen dari katalog.` : ""}
            </DialogDescription>
          </DialogHeader>
          {deleteErr && <p className="font-mono text-xs text-terra-500">{deleteErr}</p>}
          <div className="flex justify-end gap-2 mt-2">
            <Button variant="outline" onClick={() => setDeleteTarget(null)}>Batal</Button>
            <Button variant="terra" onClick={handleDelete}>Hapus</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function fromMenuItem(m: MenuItem): MenuFormPayload {
  return {
    name: m.name,
    nameTranslations: {
      id: m.nameTranslations?.id ?? m.name,
      de: m.nameTranslations?.de ?? m.name,
      en: m.nameTranslations?.en ?? m.name,
    },
    description: m.description ?? "",
    descriptionTranslations: {
      id: m.descriptionTranslations?.id ?? m.description ?? "",
      de: m.descriptionTranslations?.de ?? m.description ?? "",
      en: m.descriptionTranslations?.en ?? m.description ?? "",
    },
    price: Number(m.price),
    imageUrl: m.imageUrl ?? "",
    category: m.category,
    isAvailable: m.isAvailable,
    isFeatured: m.isFeatured,
  };
}

function MenuFormDialog({
  title,
  description,
  initial,
  onClose,
  onSubmit,
}: {
  title: string;
  description?: string;
  initial: MenuFormPayload;
  onClose: () => void;
  onSubmit: (p: MenuFormPayload) => Promise<void>;
}) {
  const [form, setForm] = useState<MenuFormPayload>(initial);
  const [submitting, setSubmitting] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const [dragOver, setDragOver] = useState(false);

  function set<K extends keyof MenuFormPayload>(key: K, value: MenuFormPayload[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }
  function setTr(field: "nameTranslations" | "descriptionTranslations", lang: "id" | "de" | "en", value: string) {
    setForm((prev) => ({
      ...prev,
      [field]: { ...prev[field], [lang]: value },
    }));
  }

  async function handleFile(file: File) {
    if (!file.type.startsWith("image/")) {
      setErr("File harus berupa gambar.");
      return;
    }
    if (file.size > 1024 * 1024) {
      setErr("Gambar terlalu besar (maks 1 MB). Gunakan URL untuk gambar besar.");
      return;
    }
    setErr(null);
    const reader = new FileReader();
    reader.onload = () => set("imageUrl", String(reader.result));
    reader.onerror = () => setErr("Gagal membaca file.");
    reader.readAsDataURL(file);
  }

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setErr(null);
    try {
      const baseName = form.nameTranslations.id?.trim() || form.nameTranslations.de?.trim() || form.nameTranslations.en?.trim() || form.name.trim();
      if (!baseName) throw new Error("Nama wajib diisi (minimal satu bahasa).");
      const payload: MenuFormPayload = {
        ...form,
        name: baseName,
        description: form.descriptionTranslations.id ?? form.description,
      };
      await onSubmit(payload);
    } catch (e: any) {
      setErr(e?.message ?? "Gagal menyimpan");
      setSubmitting(false);
    }
  }

  return (
    <Dialog open onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          {description && <DialogDescription>{description}</DialogDescription>}
        </DialogHeader>

        <form onSubmit={submit} className="space-y-6 mt-2">
          {/* Names */}
          <fieldset className="space-y-3">
            <Label>Nama Hidangan</Label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {(["id", "de", "en"] as const).map((lang) => (
                <div key={lang}>
                  <span className="font-mono text-[0.6rem] uppercase tracking-[0.22em] text-cocoa-500/60 block mb-1">
                    {lang.toUpperCase()}
                  </span>
                  <Input
                    value={form.nameTranslations[lang] ?? ""}
                    onChange={(e) => setTr("nameTranslations", lang, e.target.value)}
                    placeholder={lang === "id" ? "Nasi Iga Bakar" : lang === "de" ? "Gegrillte Rindsrippe" : "Grilled Beef Rib"}
                  />
                </div>
              ))}
            </div>
          </fieldset>

          {/* Descriptions */}
          <fieldset className="space-y-3">
            <Label>Deskripsi</Label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {(["id", "de", "en"] as const).map((lang) => (
                <div key={lang}>
                  <span className="font-mono text-[0.6rem] uppercase tracking-[0.22em] text-cocoa-500/60 block mb-1">
                    {lang.toUpperCase()}
                  </span>
                  <Textarea
                    rows={3}
                    value={form.descriptionTranslations[lang] ?? ""}
                    onChange={(e) => setTr("descriptionTranslations", lang, e.target.value)}
                  />
                </div>
              ))}
            </div>
          </fieldset>

          {/* Price + Category */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="f-price">Harga (EUR)</Label>
              <Input
                id="f-price"
                type="number"
                step="0.5"
                min="0"
                value={form.price}
                onChange={(e) => set("price", Number(e.target.value))}
                required
              />
            </div>
            <div>
              <Label htmlFor="f-cat">Kategori</Label>
              <select
                id="f-cat"
                value={form.category}
                onChange={(e) => set("category", e.target.value)}
                className="mt-3 h-12 w-full border-b border-cocoa-600/25 bg-transparent font-sans text-base text-cocoa-600 focus:outline-none focus:border-cocoa-600"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Image */}
          <div>
            <Label>Foto</Label>
            <div className="mt-3 grid sm:grid-cols-[160px_1fr] gap-4 items-start">
              <div className="relative aspect-square overflow-hidden border border-cocoa-600/15 bg-cream-100">
                <MenuImage
                  src={form.imageUrl}
                  alt="preview"
                  name={form.nameTranslations.en || form.nameTranslations.id || "Menu"}
                  category={form.category as any}
                  sizes="160px"
                  className="object-cover"
                />
              </div>
              <div className="space-y-3">
                <Input
                  placeholder="https://… atau tempel data URL"
                  value={form.imageUrl}
                  onChange={(e) => set("imageUrl", e.target.value)}
                />
                <div
                  onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                  onDragLeave={() => setDragOver(false)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setDragOver(false);
                    const f = e.dataTransfer.files?.[0];
                    if (f) handleFile(f);
                  }}
                  onClick={() => fileRef.current?.click()}
                  className={`cursor-pointer border border-dashed p-4 flex items-center justify-center gap-2 text-sm transition-colors ${
                    dragOver ? "border-terra-500 bg-terra-500/5 text-terra-500" : "border-cocoa-600/25 text-cocoa-500/70 hover:border-cocoa-600/50 hover:text-cocoa-600"
                  }`}
                >
                  <Upload className="h-4 w-4" />
                  <span className="font-mono text-[0.7rem] uppercase tracking-[0.18em]">Tarik file atau klik di sini · ≤ 1 MB</span>
                  <input
                    ref={fileRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) handleFile(f);
                    }}
                  />
                </div>
                {form.imageUrl && (
                  <button
                    type="button"
                    onClick={() => set("imageUrl", "")}
                    className="inline-flex items-center gap-1 font-mono text-[0.65rem] uppercase tracking-[0.18em] text-cocoa-500/60 hover:text-terra-500"
                  >
                    <X className="h-3 w-3" /> Hapus gambar
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Toggles */}
          <div className="flex gap-6 border-t border-cocoa-600/15 pt-5">
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={form.isAvailable}
                onChange={(e) => set("isAvailable", e.target.checked)}
                className="h-4 w-4 accent-cocoa-600"
              />
              <span className="font-mono text-xs uppercase tracking-[0.18em]">Tersedia</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={form.isFeatured}
                onChange={(e) => set("isFeatured", e.target.checked)}
                className="h-4 w-4 accent-cocoa-600"
              />
              <span className="font-mono text-xs uppercase tracking-[0.18em]">Unggulan</span>
            </label>
          </div>

          {err && <p className="font-mono text-xs text-terra-500">{err}</p>}

          <div className="flex justify-end gap-2 border-t border-cocoa-600/15 pt-5">
            <Button type="button" variant="outline" onClick={onClose}>Batal</Button>
            <Button type="submit" disabled={submitting}>{submitting ? "Menyimpan…" : "Simpan"}</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
