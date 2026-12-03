import JsonLd from "@/components/seo/JsonLd";
import { PageHero } from "@/components/ui/Section";
import { loadPage, type LocaleParams } from "@/lib/page";
import { pageMeta, breadcrumbSchema } from "@/lib/seo";
import FaqList from "@/components/home/FaqList";

export async function generateMetadata({ params }: LocaleParams) {
  const { lang, c } = await loadPage(params);
  return pageMeta(lang, "/faq", c.faq.meta.title, c.faq.meta.description);
}

export default async function Faq({ params }: LocaleParams) {
  const { lang, c } = await loadPage(params);
  return (
    <>
      <PageHero title={c.faq.title} />
      <section className="section"><div className="wrap max-w-3xl!"><FaqList items={c.faq.items} schema /></div></section>
      <JsonLd data={breadcrumbSchema(lang, [{ name: c.common.nav.home, path: "" }, { name: c.faq.title, path: "/faq" }])} />
    </>
  );
}
