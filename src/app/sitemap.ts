import type { MetadataRoute } from "next";
import { serviceSlugs } from "@/lib/content";
import { locales } from "@/lib/i18n";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/about", "/services", "/doctors", "/health-library", "/tooth-timeline", "/faq", "/terms", "/contact", "/privacy", "/disclaimer", ...serviceSlugs.map((s) => `/services/${s}`)];
  return paths.flatMap((path) =>
    locales.map((lang) => ({
      url: `${site.url}/${lang}${path}`,
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : path.startsWith("/services") ? 0.8 : 0.6,
      alternates: { languages: { "en-IN": `${site.url}/en${path}`, "mr-IN": `${site.url}/mr${path}` } },
    })),
  );
}
