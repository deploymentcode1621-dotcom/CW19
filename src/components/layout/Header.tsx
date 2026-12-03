"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Icon from "@/components/ui/Icon";
import type { Locale } from "@/lib/i18n";
import type { Content } from "@/lib/content";
import { site } from "@/lib/site";

export default function Header({ lang, common }: { lang: Locale; common: Content["common"] }) {
  const pathname = usePathname() || `/${lang}`;
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [pathname]);

  const links = [
    ["", common.nav.home], ["/about", common.nav.about], ["/services", common.nav.services],
    ["/doctors", common.nav.doctors], ["/tooth-timeline", common.nav.timeline], ["/health-library", common.nav.library],
    ["/faq", common.nav.faq], ["/contact", common.nav.contact],
  ] as const;
  const swap = (to: Locale) => pathname.replace(/^\/(en|mr)(?=\/|$)/, `/${to}`);
  const active = (p: string) => (p ? pathname.startsWith(`/${lang}${p}`) : pathname === `/${lang}`);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/90 backdrop-blur-md">
      <div className="wrap max-w-7xl! flex h-18 items-center justify-between gap-3">
        <Link href={`/${lang}`} className="logo-hover shrink-0">
          <Image src="/logo/devgiri-logo.png" alt={common.brand} width={1442} height={652} priority className="h-13 w-auto" />
        </Link>
        <nav className="hidden items-center gap-0.5 min-[1180px]:flex" aria-label={common.actions.menu}>
          {links.map(([p, label]) => (
            <Link key={p} href={`/${lang}${p}`} aria-current={active(p) ? "page" : undefined}
              className={`whitespace-nowrap rounded-full px-2 py-2 text-sm font-medium transition hover:bg-mint ${active(p) ? "bg-mint text-brand" : "text-muted"}`}>
              {label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <div className="flex rounded-full border border-line p-0.5 text-sm font-semibold" role="group" aria-label={common.actions.language}>
            {(["en", "mr"] as const).map((l) => (
              <Link key={l} href={swap(l)} hrefLang={l} lang={l} aria-current={l === lang ? "true" : undefined}
                className={`rounded-full px-3 py-1 ${l === lang ? "bg-brand text-white" : "text-muted"}`}>
                {l === "en" ? "EN" : "मराठी"}
              </Link>
            ))}
          </div>
          <a href={`tel:${site.phones[0].tel}`} className="btn-primary hidden! px-4! py-2! md:inline-flex!"><Icon name="phone" className="size-4" />{common.actions.call}</a>
          <button type="button" className="rounded-full p-2 min-[1180px]:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? common.actions.close : common.actions.menu}>
            <Icon name={open ? "close" : "menu"} />
          </button>
        </div>
      </div>
      <nav id="mobile-nav" hidden={!open} className="border-t border-line bg-white min-[1180px]:hidden">
        <div className="wrap grid py-3">
          {links.map(([p, label]) => (
            <Link key={p} href={`/${lang}${p}`} onClick={() => setOpen(false)} className={`rounded-xl px-3 py-3 font-medium ${active(p) ? "bg-mint text-brand" : ""}`}>{label}</Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
