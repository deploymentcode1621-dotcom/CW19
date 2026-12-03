import JsonLd from "@/components/seo/JsonLd";
import ServiceExplorer from "@/components/services/ServiceExplorer";
import { PageHero } from "@/components/ui/Section";
import { loadPage, type LocaleParams } from "@/lib/page";
import { pageMeta, breadcrumbSchema } from "@/lib/seo";

export async function generateMetadata({ params }: LocaleParams) {
  const { lang, c } = await loadPage(params);
  return pageMeta(lang, "/services", c.services.meta.title, c.services.meta.description);
}

export default async function Services({ params }: LocaleParams) {
  const { lang, c } = await loadPage(params);
  const s = c.services;
  return (
    <>
      <PageHero title={s.title} text={s.intro} />
      <section className="section">
        <div className="wrap">
          <ServiceExplorer lang={lang} services={s} more={c.common.actions.readMore} />
          <div className="card mt-12">
            <h2 className="h2">{s.also.title}</h2>
            <ul className="mt-5 grid gap-3 md:grid-cols-2">{s.also.items.map((x) => <li key={x} className="rounded-xl bg-mint p-4">{x}</li>)}</ul>
          </div>
        </div>
      </section>
      <JsonLd data={breadcrumbSchema(lang, [{ name: c.common.nav.home, path: "" }, { name: s.title, path: "/services" }])} />
    </>
  );
}
