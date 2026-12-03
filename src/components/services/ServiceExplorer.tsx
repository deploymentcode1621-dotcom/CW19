"use client";
import { useState } from "react";
import ServiceCard from "@/components/services/ServiceCard";
import type { Locale } from "@/lib/i18n";
import type { Content } from "@/lib/content";

export default function ServiceExplorer({ lang, services, more }: { lang: Locale; services: Content["services"]; more: string }) {
  const [filter, setFilter] = useState("all");
  return (
    <>
      <div className="mb-8 flex flex-wrap gap-2">
        {Object.entries(services.categories).map(([key, label]) => (
          <button key={key} type="button" onClick={() => setFilter(key)} aria-pressed={filter === key}
            className={`cursor-pointer rounded-full border px-4 py-2 text-sm font-semibold transition ${filter === key ? "border-brand bg-brand text-white" : "border-line bg-white hover:border-brand"}`}>
            {label}
          </button>
        ))}
      </div>
      {/* All cards stay in the HTML so search engines can read them; the filter only hides. */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {services.items.map((s) => (
          <div key={s.slug} className="grid" hidden={filter !== "all" && s.category !== filter}>
            <ServiceCard lang={lang} s={s} more={more} />
          </div>
        ))}
      </div>
    </>
  );
}
