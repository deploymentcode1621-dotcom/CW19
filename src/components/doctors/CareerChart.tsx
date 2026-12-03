import { num } from "@/lib/format";
import type { Locale } from "@/lib/i18n";
import type { Content } from "@/lib/content";

/** Parallel year lines for both dentists. Only dated milestones are plotted. */
export default function CareerChart({ lang, doctors }: { lang: Locale; doctors: Content["doctors"] }) {
  const now = new Date().getFullYear();
  const pct = (y: number) => ((y - 2006) / (now - 2006)) * 100;
  const practiceFrom: Record<string, number> = { ganesh: 2009, nilam: 2011 };
  const c = doctors.chart;
  return (
    <figure className="panel">
      <figcaption className="h2 mb-8">{c.title}</figcaption>
      {doctors.items.map((d) => {
        const start = practiceFrom[d.id];
        return (
          <div key={d.id} className="mb-8">
            <p className="font-semibold">{d.name}</p>
            <p className="text-sm text-muted">{c.study}: {num(2006, lang)} · {c.practice}: {num(start, lang)}</p>
            <div className="relative mx-2 mt-4 h-3 rounded-full bg-paper" aria-hidden="true">
              <div className="grow-bar absolute inset-y-0 right-0 rounded-full bg-brand/60" style={{ left: `${pct(start)}%` }} />
              {[2006, start].map((y) => <span key={y} className="absolute top-1/2 size-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-white bg-brand shadow" style={{ left: `${pct(y)}%` }} />)}
            </div>
          </div>
        );
      })}
      <div className="flex justify-between text-sm text-muted"><span>{num(2006, lang)}</span><span>{c.today} ({num(now, lang)})</span></div>
    </figure>
  );
}
