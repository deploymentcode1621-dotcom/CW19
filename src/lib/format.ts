import type { Locale } from "./i18n";

/** Shows digits in Devanagari on Marathi pages. */
export const num = (value: string | number, lang: Locale) =>
  lang === "mr" ? String(value).replace(/\d/g, (d) => "०१२३४५६७८९"[Number(d)]) : String(value);
