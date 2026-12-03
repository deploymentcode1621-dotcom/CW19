"use client";
import Link from "next/link";
import { useState } from "react";
import type { Locale } from "@/lib/i18n";
import type { Content } from "@/lib/content";

export default function SymptomCheck({ lang, check, book }: { lang: Locale; check: Content["oralHealth"]["check"]; book: string }) {
  const [picked, setPicked] = useState<number[]>([]);
  const toggle = (i: number) => setPicked((p) => (p.includes(i) ? p.filter((x) => x !== i) : [...p, i]));
  const some = picked.length > 0;
  return (
    <div className="card">
      <h2 className="h2">{check.title}</h2>
      <p className="mt-2 text-sm text-muted">{check.hint}</p>
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {check.signs.map((s, i) => (
          <label key={s} className={`flex cursor-pointer items-center gap-3 rounded-2xl border p-4 transition ${picked.includes(i) ? "border-brand bg-mint" : "border-line"}`}>
            <input type="checkbox" className="size-5 accent-brand" checked={picked.includes(i)} onChange={() => toggle(i)} />
            <span>{s}</span>
          </label>
        ))}
      </div>
      <div aria-live="polite" className={`mt-6 rounded-2xl border-l-4 p-5 ${some ? "border-rose bg-peach" : "border-brand bg-mint"}`}>
        <p className="font-medium">{some ? check.some : check.none}</p>
        {some && <Link href={`/${lang}/contact#appointment`} className="btn-primary mt-4">{book}</Link>}
      </div>
    </div>
  );
}
