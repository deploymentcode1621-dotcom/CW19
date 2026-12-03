import Link from "next/link";
import Icon from "@/components/ui/Icon";
import type { Locale } from "@/lib/i18n";
import type { Service } from "@/lib/content";

export default function ServiceCard({ lang, s, more, wide = false, tint = "" }: { lang: Locale; s: Service; more: string; wide?: boolean; tint?: string }) {
  return (
    <Link href={`/${lang}/services/${s.slug}`} className={`card group flex flex-col reveal ${tint} ${wide ? "lg:col-span-2" : ""}`}>
      <span className={`mb-5 grid size-12 place-items-center rounded-2xl bg-white text-brand shadow-sm transition group-hover:rotate-6 group-hover:scale-110`}><Icon name={s.icon} className="size-7" /></span>
      <h3 className="font-display text-xl">{s.title}</h3>
      <p className={`mt-2 grow text-muted`}>{s.summary}</p>
      <span className={`mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand-deep`}>
        {more}<Icon name="arrow" className="size-4 transition group-hover:translate-x-1" />
      </span>
    </Link>
  );
}
