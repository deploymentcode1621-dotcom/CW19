import { notFound } from "next/navigation";
import { isLocale } from "./i18n";
import { getContent } from "./content";

export type LocaleParams = { params: Promise<{ locale: string }> };

export async function loadPage(params: Promise<{ locale: string }>) {
  const { locale: lang } = await params;
  if (!isLocale(lang)) notFound();
  return { lang, c: getContent(lang) };
}
