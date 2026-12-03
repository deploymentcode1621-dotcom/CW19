"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import data from "@/content/notfound.json";

export default function NotFound() {
  const lang = usePathname()?.startsWith("/mr") ? "mr" : "en";
  return (
    <section className="wrap section text-center">
      <p className="font-display text-7xl text-brand">404</p>
      <h1 className="h2 mt-3">{data.title[lang]}</h1>
      <Link href={`/${lang}`} className="btn-primary mt-6">{data.back[lang]}</Link>
    </section>
  );
}
