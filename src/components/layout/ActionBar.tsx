import Link from "next/link";
import Icon from "@/components/ui/Icon";
import type { Locale } from "@/lib/i18n";
import type { Content } from "@/lib/content";
import { site, mapsLink } from "@/lib/site";

/** Thumb-friendly call / book / directions bar on phones. */
export default function ActionBar({ lang, common }: { lang: Locale; common: Content["common"] }) {
  const cls = "flex flex-col items-center gap-0.5 py-2 text-xs font-semibold";
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-line bg-white md:hidden">
      <a href={`tel:${site.phones[0].tel}`} className={cls}><Icon name="phone" className="size-5" />{common.actions.call}</a>
      <Link href={`/${lang}/contact#appointment`} className={`${cls} bg-brand text-white`}><Icon name="tooth" className="size-5" />{common.actions.book}</Link>
      <a href={mapsLink} target="_blank" rel="noopener noreferrer" className={cls}><Icon name="pin" className="size-5" />{common.actions.directions}</a>
    </div>
  );
}
