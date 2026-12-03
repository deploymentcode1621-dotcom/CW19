import type { Metadata } from "next";
import { site } from "./site";
import type { Locale } from "./i18n";
import { getContent } from "./content";

/** path is "" for home, otherwise "/about" etc. */
export function pageMeta(lang: Locale, path: string, title: string, description: string): Metadata {
  const brand = getContent(lang).common.brand;
  const withBrand = title.includes(brand) ? title : `${title} | ${brand}`;
  const full = withBrand.length > 65 ? title : withBrand; // avoid truncation in search results
  const url = `${site.url}/${lang}${path}`;
  const image = { url: `${site.url}/og-image.jpg`, width: 1200, height: 630, alt: brand };
  return {
    title: { absolute: full },
    description,
    alternates: {
      canonical: url,
      languages: {
        "en-IN": `${site.url}/en${path}`,
        "mr-IN": `${site.url}/mr${path}`,
        "x-default": `${site.url}/en${path}`,
      },
    },
    openGraph: {
      title: full, description, url, siteName: brand, type: "website",
      locale: lang === "mr" ? "mr_IN" : "en_IN",
      alternateLocale: lang === "mr" ? "en_IN" : "mr_IN",
      images: [image],
    },
    twitter: { card: "summary_large_image", title: full, description, images: [image.url] },
  };
}

export function clinicSchema(lang: Locale) {
  const c = getContent(lang);
  return {
    "@context": "https://schema.org",
    "@type": "Dentist",
    "@id": `${site.url}/#clinic`,
    name: c.common.brand,
    alternateName: getContent(lang === "en" ? "mr" : "en").common.brand,
    slogan: c.common.tagline,
    url: `${site.url}/${lang}`,
    logo: `${site.url}/logo/devgiri-logo.png`,
    image: `${site.url}/images/clinic-building.jpg`,
    telephone: site.phones.map((p) => p.tel),
    foundingDate: "2009",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Beside Reliance Trends, Khardekar Stop, Ausa Road",
      addressLocality: "Latur",
      addressRegion: "Maharashtra",
      postalCode: site.postalCode,
      addressCountry: "IN",
    },
    areaServed: "Latur",
    hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.geoQuery)}`,
    sameAs: [site.instagram, site.facebook].filter(Boolean),
    employee: c.doctors.items.map((d) => ({ "@type": "Person", name: d.name, jobTitle: "Dentist" })),
    availableService: c.services.items.map((s) => ({
      "@type": "MedicalProcedure", name: s.title, url: `${site.url}/${lang}/services/${s.slug}`,
    })),
  };
}

export const breadcrumbSchema = (lang: Locale, crumbs: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: crumbs.map((x, i) => ({
    "@type": "ListItem", position: i + 1, name: x.name, item: `${site.url}/${lang}${x.path}`,
  })),
});

export const faqSchema = (items: { q: string; a: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});
