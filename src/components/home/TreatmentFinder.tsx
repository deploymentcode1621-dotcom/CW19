"use client";
import Link from "next/link";
import { useState } from "react";
import Icon from "@/components/ui/Icon";
import type { Locale } from "@/lib/i18n";
import type { Content, Service } from "@/lib/content";

export default function TreatmentFinder({ lang, data, services }: { lang: Locale; data: Content["home"]["finder"]; services: Service[] }) {
  const [i, setI] = useState(0);
  const matches = data.concerns[i].slugs.map((slug) => services.find((s) => s.slug === slug)!);
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
      <div className="flex flex-wrap content-start gap-3">
        {data.concerns.map((c, k) => (
          <button key={c.label} type="button" onClick={() => setI(k)} aria-pressed={i === k} className="chip px-5! py-3! text-base!">{c.label}</button>
        ))}
      </div>
      <div className="panel" aria-live="polite">
        <p className="text-sm font-semibold text-muted">{data.result}</p>
        <ul key={i} className="mt-4 space-y-3">
          {matches.map((s, k) => (
            <li key={s.slug} className="pop" style={{ animationDelay: `${k * 90}ms` }}>
              <Link href={`/${lang}/services/${s.slug}`} className="group flex items-center gap-4 rounded-2xl bg-paper p-4 transition hover:bg-mint">
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-white text-brand"><Icon name={s.icon} className="size-7" /></span>
                <span className="grow"><span className="block font-semibold">{s.title}</span><span className="text-sm text-muted">{s.summary}</span></span>
                <Icon name="arrow" className="size-5 shrink-0 text-brand transition group-hover:translate-x-1" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
