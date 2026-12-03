/** Facts that do not need translation. Edit here; every page, SEO tag and schema updates. */
export const site = {
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.example.com").replace(/\/$/, ""),
  geoQuery: "Devgiri Dental Solutions, Khardekar Stop, Ausa Road, Latur 413531",
  postalCode: "413531", // please confirm
  instagram: "https://www.instagram.com/devgiri_dentalsolutions/",
  facebook: "", // paste the Facebook page URL
  email: "", // clinic email, if any
  /** Leave empty until confirmed, e.g. "Mon-Sat 10:00-20:00" in both languages. */
  hours: { en: "", mr: "" },
  /** State Dental Council registration numbers; shown on the Doctors page when filled. */
  registration: { ganesh: "", nilam: "" } as Record<string, string>,
  phones: [
    { id: "ganesh", tel: "+917576818181", en: "75768 18181", mr: "७५७६८ १८१८१" },
    { id: "nilam", tel: "+919852431431", en: "98524 31431", mr: "९८५२४ ३१४३१" },
  ],
  developer: { name: "CodeWinX IT Solutions", email: "codewinxitsolution@gmail.com" },
} as const;

export const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.geoQuery)}`;
export const mapsEmbed = `https://maps.google.com/maps?q=${encodeURIComponent(site.geoQuery)}&output=embed`;
