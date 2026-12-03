import JsonLd from "@/components/seo/JsonLd";
import { PageHero } from "@/components/ui/Section";
import { loadPage, type LocaleParams } from "@/lib/page";
import { pageMeta, breadcrumbSchema } from "@/lib/seo";
import EruptionChart from "@/components/timeline/EruptionChart";
import ToothTimeline from "@/components/timeline/ToothTimeline";

export async function generateMetadata({ params }: LocaleParams) {
  const { lang, c } = await loadPage(params);
  return pageMeta(lang, "/tooth-timeline", c.timeline.meta.title, c.timeline.meta.description);
}

export default async function Timeline({ params }: LocaleParams) {
  const { lang, c } = await loadPage(params);
  const t = c.timeline;
  return (
    <>
      <PageHero title={t.title} text={t.intro} />
      <section className="section"><div className="wrap"><ToothTimeline lang={lang} data={t} /></div></section>
      <section className="section bg-mint/50"><div className="wrap"><EruptionChart lang={lang} data={t} /></div></section>
      <JsonLd data={breadcrumbSchema(lang, [{ name: c.common.nav.home, path: "" }, { name: t.title, path: "/tooth-timeline" }])} />
    </>
  );
}
