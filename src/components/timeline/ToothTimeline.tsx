"use client";
import { useState } from "react";
import ToothArch, { type Tooth } from "@/components/ui/ToothArch";
import { num } from "@/lib/format";
import type { Locale } from "@/lib/i18n";
import type { Content } from "@/lib/content";

const ages = [0.25, 0.75, 1, 1.5, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 15, 18, 21, 25]; // years

/* Illustrative mid-points of the typical ranges shown in the chart below. */
function stateOf(t: Tooth, age: number): "permanent" | "milk" | "none" {
  const i = t.position - 1;
  const permanentAt = [7, 8, 11, 10, 11, 6, 12, 21][i];
  if (age >= permanentAt) return "permanent";
  if (t.position > 5) return "none";
  const upper = [10, 12, 20, 16, 27];
  const lower = [8, 15, 20, 16, 27];
  return age * 12 >= (t.jaw === "upper" ? upper : lower)[i] ? "milk" : "none";
}
const colours = { milk: "#f6d9a8", permanent: "#7fbdb4", none: "#f4f6f5" };

export default function ToothTimeline({ lang, data }: { lang: Locale; data: Content["timeline"] }) {
  const [index, setIndex] = useState(8);
  const age = ages[index];
  const label = age < 2 ? `${num(Math.round(age * 12), lang)} ${data.months}` : `${num(age, lang)} ${data.years}`;
  const stage = data.stages.find((s) => age <= Number(s.max))!;
  return (
    <div className="grid items-center gap-8 lg:grid-cols-2">
      <div className="panel">
        <ToothArch title={`${data.title}: ${label}`} upperLabel={data.upper} lowerLabel={data.lower} fill={(t) => colours[stateOf(t, age)]} />
        <ul className="mt-4 flex flex-wrap justify-center gap-4 text-sm">
          {(["milk", "permanent", "none"] as const).map((k) => (
            <li key={k} className="flex items-center gap-2"><span className="size-4 rounded border border-line" style={{ background: colours[k] }} />{data[k]}</li>
          ))}
        </ul>
      </div>
      <div>
        <label htmlFor="age" className="text-muted">{data.ageLabel}</label>
        <output htmlFor="age" className="block font-display text-5xl text-brand-deep">{label}</output>
        <input id="age" type="range" min={0} max={ages.length - 1} value={index} aria-valuetext={label}
          onChange={(e) => setIndex(Number(e.target.value))} className="mt-5 w-full cursor-pointer accent-brand" />
        <div key={stage.title} className="panel pop mt-6" aria-live="polite">
          <h2 className="h2">{stage.title}</h2>
          <p className="mt-3 text-lg text-muted">{stage.text}</p>
        </div>
      </div>
    </div>
  );
}
