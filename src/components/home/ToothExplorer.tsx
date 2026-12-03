"use client";
import Link from "next/link";
import { useState } from "react";
import ToothArch from "@/components/ui/ToothArch";
import type { Locale } from "@/lib/i18n";
import type { Content } from "@/lib/content";

const typeOf = (p: number) => (p <= 2 ? "incisor" : p === 3 ? "canine" : p <= 5 ? "premolar" : p <= 7 ? "molar" : "wisdom");

export default function ToothExplorer({ lang, data, services }: { lang: Locale; data: Content["home"]["explorer"]; services: { slug: string; title: string }[] }) {
  const [active, setActive] = useState("molar");
  const info = data.types.find((t) => t.id === active)!;
  return (
    <div className="grid items-center gap-8 lg:grid-cols-2">
      <div className="reveal panel">
        <ToothArch title={data.title} upperLabel={data.upper} lowerLabel={data.lower}
          fill={(t) => (typeOf(t.position) === active ? "#7fbdb4" : "#ffffff")} onSelect={(t) => setActive(typeOf(t.position))} />
      </div>
      <div>
        <div className="flex flex-wrap gap-2">
          {data.types.map((t) => (
            <button key={t.id} type="button" onClick={() => setActive(t.id)} aria-pressed={active === t.id} className="chip">{t.name}</button>
          ))}
        </div>
        <div key={active} className="panel pop mt-5" aria-live="polite">
          <h3 className="font-display text-2xl text-brand-deep">{info.name}</h3>
          <p className="mt-1 text-sm text-muted">{data.count}: {info.count}</p>
          <p className="mt-4 text-lg">{info.job}</p>
          <p className="mt-5 mb-2 text-sm font-semibold text-muted">{data.related}</p>
          <ul className="flex flex-wrap gap-2">
            {info.care.map((slug) => (
              <li key={slug}><Link href={`/${lang}/services/${slug}`} className="inline-block rounded-full bg-mint px-4 py-2 text-sm font-semibold text-brand-deep hover:bg-brand hover:text-white">{services.find((s) => s.slug === slug)?.title} →</Link></li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
