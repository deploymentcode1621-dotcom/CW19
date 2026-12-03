import { num } from "@/lib/format";
import type { Locale } from "@/lib/i18n";
import type { Content } from "@/lib/content";

/** Visit steps on a line that draws itself as you scroll. */
export default function Pathway({ lang, steps }: { lang: Locale; steps: Content["home"]["journey"]["steps"] }) {
  return (
    <ol className="relative mx-auto max-w-4xl">
      <span aria-hidden="true" className="draw absolute top-0 bottom-0 left-5 w-0.5 bg-linear-to-b from-brand/60 via-brand/30 to-transparent md:left-1/2" />
      {steps.map((s, i) => (
        <li key={s.title} className={`relative mb-8 pl-16 md:w-1/2 md:pl-0 ${i % 2 ? "md:ml-auto md:pl-12" : "md:pr-12 md:text-right"}`}>
          <span className={`absolute top-4 left-0 grid size-10 place-items-center rounded-full border-4 border-paper bg-brand font-bold text-white ${i % 2 ? "md:-left-5" : "md:-right-5 md:left-auto"}`}>{num(i + 1, lang)}</span>
          <div className="reveal panel p-5!"><h3 className="font-display text-xl text-brand-deep">{s.title}</h3><p className="mt-2 text-muted">{s.text}</p></div>
        </li>
      ))}
    </ol>
  );
}
