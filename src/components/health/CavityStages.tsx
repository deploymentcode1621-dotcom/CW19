"use client";
import Link from "next/link";
import { useState } from "react";
import { num } from "@/lib/format";
import type { Locale } from "@/lib/i18n";
import type { Content } from "@/lib/content";

const tooth = "M60 40C90 20 120 45 150 45S210 20 240 40c35 28 20 90 0 130-18 36-15 130-42 130-24 0-18-85-48-85s-24 85-48 85c-27 0-24-94-42-130-20-40-35-102 0-130Z";
const decay = [
  <ellipse key="1" cx="150" cy="50" rx="22" ry="9" />,
  <path key="2" d="M122 46c10 40 46 40 56 0-18 8-38 8-56 0Z" />,
  <path key="3" d="M120 46c8 40 16 55 30 92 14-37 22-52 30-92-20 10-40 10-60 0Z" />,
  <g key="4"><path d="M118 46c8 40 16 55 32 100 16-45 24-60 32-100-22 10-42 10-64 0Z" /><circle cx="102" cy="296" r="17" fill="#d9776b" /></g>,
];

export default function CavityStages({ lang, data, more }: { lang: Locale; data: Content["oralHealth"]["cavity"]; more: string }) {
  const [i, setI] = useState(0);
  const s = data.stages[i];
  return (
    <div className="panel">
      <h2 className="h2">{data.title}</h2>
      <p className="mt-2 text-muted">{data.hint}</p>
      <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {data.stages.map((x, k) => (
          <button key={x.name} type="button" onClick={() => setI(k)} aria-pressed={i === k} className="chip">{num(k + 1, lang)}. {x.name}</button>
        ))}
      </div>
      <div className="mt-6 grid items-center gap-6 md:grid-cols-2">
        <svg viewBox="0 0 300 330" className="mx-auto w-full max-w-64" role="img" aria-label={data.imageAlt}>
          <path d={tooth} fill="#ffffff" stroke="#8fb3ad" strokeWidth="3" />
          <path d={tooth} fill="#f6e7c4" transform="translate(150 160) scale(.8) translate(-150 -160)" />
          <path d="M122 105c12-14 44-14 56 0 8 28-4 46-8 70l18 90c-14-10-18-70-38-70s-24 60-38 70l18-90c-4-24-16-42-8-70Z" fill="#eeb4ab" />
          <g key={i} className="pop" fill="#8a6246">{decay[i]}</g>
        </svg>
        <div key={i} className="pop" aria-live="polite">
          <p className="text-sm font-semibold text-muted">{data.feelLabel}</p><p className="mt-1 text-lg">{s.feel}</p>
          <p className="mt-5 text-sm font-semibold text-muted">{data.careLabel}</p><p className="mt-1 text-lg">{s.care}</p>
          <Link href={`/${lang}/services/${s.slug}`} className="btn-ghost mt-5">{more} →</Link>
        </div>
      </div>
    </div>
  );
}
