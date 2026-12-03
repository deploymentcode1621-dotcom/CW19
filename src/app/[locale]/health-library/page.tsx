import JsonLd from "@/components/seo/JsonLd";
import { PageHero } from "@/components/ui/Section";
import { loadPage, type LocaleParams } from "@/lib/page";
import { pageMeta, breadcrumbSchema } from "@/lib/seo";
import CavityStages from "@/components/health/CavityStages";
import SymptomCheck from "@/components/health/SymptomCheck";

export async function generateMetadata({ params }: LocaleParams) {
  const { lang, c } = await loadPage(params);
  return pageMeta(lang, "/health-library", c.oralHealth.meta.title, c.oralHealth.meta.description);
}

export default async function HealthLibrary({ params }: LocaleParams) {
  const { lang, c } = await loadPage(params);
  const o = c.oralHealth;
  return (
    <>
      <PageHero title={o.heading} text={c.common.motto} />
      <section className="section">
        <div className="wrap max-w-4xl! space-y-10">
          <div className="space-y-4 text-lg text-muted"><h2 className="h2 text-ink">{o.title}</h2>{o.paragraphs.map((p) => <p key={p}>{p}</p>)}</div>
          <CavityStages lang={lang} data={o.cavity} more={c.common.actions.readMore} />
          <SymptomCheck lang={lang} check={o.check} book={c.common.actions.book} />
          <div>
            <h2 className="h2 mb-5">{o.habits.title}</h2>
            <ul className="grid gap-4 sm:grid-cols-2">{o.habits.items.map((x) => <li key={x} className="reveal rounded-2xl bg-mint p-5 font-medium">{x}</li>)}</ul>
          </div>
        </div>
      </section>
      <JsonLd data={breadcrumbSchema(lang, [{ name: c.common.nav.home, path: "" }, { name: o.heading, path: "/health-library" }])} />
    </>
  );
}
