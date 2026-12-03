import type { Metadata, Viewport } from "next";
import { Mukta, Tiro_Devanagari_Marathi } from "next/font/google";
import "../globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ActionBar from "@/components/layout/ActionBar";
import JsonLd from "@/components/seo/JsonLd";
import HtmlLang from "@/components/layout/HtmlLang";
import { locales } from "@/lib/i18n";
import { loadPage } from "@/lib/page";
import { clinicSchema } from "@/lib/seo";
import { site } from "@/lib/site";

const body = Mukta({ subsets: ["latin", "devanagari"], weight: ["400", "500", "600", "700"], variable: "--font-body-face", display: "swap" });
const display = Tiro_Devanagari_Marathi({ subsets: ["latin", "devanagari"], weight: "400", variable: "--font-display-face", display: "swap" });

export const generateStaticParams = () => locales.map((locale) => ({ locale }));

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  manifest: "/manifest.webmanifest",
  verification: { google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION || undefined },
  formatDetection: { telephone: false },
};
export const viewport: Viewport = { themeColor: "#eaf4f0" };

export default async function RootLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { lang, c } = await loadPage(params);
  return (
    <html lang={lang} className={`${body.variable} ${display.variable}`} data-scroll-behavior="smooth">
      <body>
        <HtmlLang lang={lang} />
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-white focus:p-3">{c.common.actions.skip}</a>
        <Header lang={lang} common={c.common} />
        <main id="main">{children}</main>
        <Footer lang={lang} common={c.common} />
        <ActionBar lang={lang} common={c.common} />
        <JsonLd data={clinicSchema(lang)} />
      </body>
    </html>
  );
}
