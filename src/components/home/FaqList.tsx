import JsonLd from "@/components/seo/JsonLd";
import { faqSchema } from "@/lib/seo";

export default function FaqList({ items, schema = false }: { items: { q: string; a: string }[]; schema?: boolean }) {
  return (
    <>
      {items.map((f) => (
        <details key={f.q} className="group mb-3 rounded-2xl border border-line bg-white p-5">
          <summary className="flex cursor-pointer list-none justify-between gap-4 font-semibold">{f.q}<span className="text-brand transition group-open:rotate-45" aria-hidden="true">＋</span></summary>
          <p className="pop mt-3 text-muted">{f.a}</p>
        </details>
      ))}
      {schema && <JsonLd data={faqSchema(items)} />}
    </>
  );
}
