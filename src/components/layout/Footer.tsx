import Link from "next/link";
import Icon from "@/components/ui/Icon";
import type { Locale } from "@/lib/i18n";
import type { Content } from "@/lib/content";
import { site, mapsLink } from "@/lib/site";

export default function Footer({ lang, common }: { lang: Locale; common: Content["common"] }) {
  const year = new Date().getFullYear();
  const n = common.nav;
  const explore = [["/about", n.about], ["/services", n.services], ["/doctors", n.doctors], ["/tooth-timeline", n.timeline], ["/health-library", n.library], ["/faq", n.faq], ["/contact", n.contact]];
  return (
    <footer className="border-t border-line bg-mint/60 pb-24 text-muted md:pb-0">
      <div className="wrap grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1.2fr]">
        <div>
          <p className="font-display text-2xl text-ink">{common.brand}</p>
          <p className="mt-1 text-brand-deep">{common.tagline}</p>
          <p className="mt-4 max-w-sm text-sm">{common.footer.note}</p>
        </div>
        <nav aria-label={common.footer.explore}>
          <p className="mb-3 font-semibold text-ink">{common.footer.explore}</p>
          <ul className="space-y-2 text-sm">
            {explore.map(([p, l]) => <li key={p}><Link className="hover:text-brand-deep" href={`/${lang}${p}`}>{l}</Link></li>)}
            <li><Link className="hover:text-brand-deep" href={`/${lang}/privacy`}>{common.footer.privacy}</Link></li>
            <li><Link className="hover:text-brand-deep" href={`/${lang}/terms`}>{common.footer.terms}</Link></li>
            <li><Link className="hover:text-brand-deep" href={`/${lang}/disclaimer`}>{common.footer.disclaimer}</Link></li>
          </ul>
        </nav>
        <div className="text-sm">
          <p className="mb-3 font-semibold text-ink">{common.footer.contact}</p>
          <address className="not-italic">
            <a href={mapsLink} target="_blank" rel="noopener noreferrer" className="flex gap-2 hover:text-brand-deep"><Icon name="pin" className="size-5 shrink-0" />{common.address}</a>
            {site.phones.map((p) => <a key={p.tel} href={`tel:${p.tel}`} className="mt-3 flex gap-2 hover:text-brand-deep"><Icon name="phone" className="size-5" />{p[lang]}</a>)}
          </address>
          <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block hover:text-brand-deep">Instagram: devgiri_dentalsolutions</a>
        </div>
      </div>
      <div className="gold-rule" />
      <div className="wrap flex flex-col items-center justify-between gap-5 py-7 text-center text-sm md:flex-row md:text-left">
        <p>© {year} {common.brand}. {common.footer.rights}</p>
        <a href={`mailto:${site.developer.email}?subject=Website%20enquiry`} className="credit group">
          <span className="text-xs text-muted">{common.footer.crafted}</span>
          <span className="credit-name">✦ {site.developer.name} ✦</span>
          <span className="text-xs text-muted group-hover:text-ink">{site.developer.email}</span>
        </a>
      </div>
    </footer>
  );
}
