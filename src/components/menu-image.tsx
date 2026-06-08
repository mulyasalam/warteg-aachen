"use client";

import Image from "next/image";
import { useState } from "react";

type Category = "rice" | "noodle" | "side" | "drink";

const palette: Record<Category, { bg: string; ink: string; accent: string; glyph: string }> = {
  rice:   { bg: "#00693E", ink: "#FBF7EF", accent: "#D4A547", glyph: "RC" },
  noodle: { bg: "#003D24", ink: "#FBF7EF", accent: "#B86A3C", glyph: "ND" },
  side:   { bg: "#0F7A4B", ink: "#FBF7EF", accent: "#D4A547", glyph: "SD" },
  drink:  { bg: "#B86A3C", ink: "#FBF7EF", accent: "#D4A547", glyph: "DR" },
};

function makeSvg(name: string, category: Category) {
  const p = palette[category];
  const letters = name
    .replace(/[^A-Za-z\s]/g, "")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");
  const safeName = name.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").slice(0, 28);

  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 500' preserveAspectRatio='xMidYMid slice'>
  <rect width='400' height='500' fill='${p.bg}'/>
  <g opacity='0.18' stroke='${p.ink}' stroke-width='0.6' fill='none'>
    <circle cx='200' cy='260' r='150'/>
    <circle cx='200' cy='260' r='110'/>
    <circle cx='200' cy='260' r='70'/>
  </g>
  <g transform='translate(200 260)' fill='${p.ink}'>
    <text x='0' y='10' text-anchor='middle' font-family='Georgia, serif' font-size='86' font-style='italic'>${letters || "·"}</text>
  </g>
  <rect x='30' y='30' width='40' height='2' fill='${p.accent}'/>
  <text x='30' y='58' fill='${p.ink}' font-family='ui-monospace, Menlo, monospace' font-size='10' letter-spacing='3'>${p.glyph} · WARTEG</text>
  <text x='30' y='458' fill='${p.ink}' font-family='Georgia, serif' font-size='18' font-style='italic'>${safeName}</text>
  <text x='30' y='480' fill='${p.ink}' opacity='0.5' font-family='ui-monospace, Menlo, monospace' font-size='9' letter-spacing='2'>AACHEN · 52062</text>
</svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export function MenuImage({
  src,
  alt,
  category,
  name,
  fill = true,
  sizes,
  className,
  priority,
}: {
  src: string;
  alt: string;
  category: Category;
  name: string;
  fill?: boolean;
  sizes?: string;
  className?: string;
  priority?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  const effective = failed || !src ? makeSvg(name, category) : src;
  const isDataUrl = effective.startsWith("data:");

  return (
    <Image
      key={effective}
      src={effective}
      alt={alt}
      fill={fill}
      sizes={sizes}
      className={className}
      priority={priority}
      unoptimized={failed || isDataUrl}
      onError={() => setFailed(true)}
    />
  );
}
