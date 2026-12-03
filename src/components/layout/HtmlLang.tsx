"use client";
import { useEffect } from "react";

/** Keeps <html lang> right when the visitor switches language without a full reload. */
export default function HtmlLang({ lang }: { lang: string }) {
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  return null;
}
