import { num } from "@/lib/format";
import type { Locale } from "@/lib/i18n";
import type { Content } from "@/lib/content";

type Row = Content["timeline"]["chart"]["baby"][number];

function Bars({ lang, title, rows, min, max, ticks, color }: { lang: Locale; title: string; rows: Row[]; min: number; max: number; ticks: number[]; color: string }) {
  const pct = (v: number) => ((v - min) / (max - min)) * 100;
  return (
    <figure className="panel">
      <figcaption className="mb-5 font-display text-xl text-brand-deep">{title}</figcaption>
      <ul className="space-y-4">
        {rows.map((r) => (
          <li key={r.id}>
            <div className="flex flex-wrap justify-between gap-x-3 text-sm"><span className="font-semibold">{r.name}</span><span className="text-muted">{r.range}</span></div>
            <div className="mt-1 h-3 rounded-full bg-paper">
              <div className={`grow-bar h-full rounded-full ${color}`} style={{ marginLeft: `${pct(Number(r.from))}%`, width: `${pct(Number(r.to)) - pct(Number(r.from))}%` }} />
            </div>
          </li>
        ))}
      </ul>
      <div className="relative mt-3 h-5 text-xs text-muted" aria-hidden="true">
        {ticks.map((v) => <span key={v} className="absolute -translate-x-1/2" style={{ left: `${pct(v)}%` }}>{num(v, lang)}</span>)}
      </div>
    </figure>
  );
}

export default function EruptionChart({ lang, data }: { lang: Locale; data: Content["timeline"] }) {
  return (
    <>
      <h2 className="h2 mb-6">{data.chart.title}</h2>
      <div className="grid items-start gap-6 lg:grid-cols-2">
        <Bars lang={lang} title={`${data.milk} (${data.months})`} rows={data.chart.baby} min={0} max={36} ticks={[6, 12, 18, 24, 30]} color="bg-[#e9b96a]" />
        <Bars lang={lang} title={`${data.permanent} (${data.years})`} rows={data.chart.adult} min={4} max={26} ticks={[6, 10, 14, 18, 22]} color="bg-brand/70" />
      </div>
      <p className="mt-4 text-sm text-muted">{data.chart.note}</p>
    </>
  );
}
