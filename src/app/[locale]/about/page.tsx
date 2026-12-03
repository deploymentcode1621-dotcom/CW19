import Image from "next/image";
import JsonLd from "@/components/seo/JsonLd";
import { PageHero } from "@/components/ui/Section";
import { loadPage, type LocaleParams } from "@/lib/page";
import { pageMeta, breadcrumbSchema } from "@/lib/seo";

export async function generateMetadata({ params }: LocaleParams) {
  const { lang, c } = await loadPage(params);
  return pageMeta(lang, "/about", c.about.meta.title, c.about.meta.description);
}

export default async function About({ params }: LocaleParams) {
  const { lang, c } = await loadPage(params);
  const a = c.about;
  return (
    <>
      <PageHero title={a.title} text={c.common.tagline} />
      <section className="section">
        <div className="wrap grid items-start gap-10 md:grid-cols-[3fr_2fr]">
          <div className="space-y-5 text-lg text-muted">{a.text.map((p) => <p key={p}>{p}</p>)}
            <p className="font-display text-3xl text-brand">“{c.common.motto}”</p>
          </div>
          <Image src="/images/clinic-building.jpg" alt={a.photoAlt} width={692} height={1008} sizes="(min-width: 768px) 40vw, 100vw" className="h-auto w-full rounded-3xl" />
        </div>
      </section>
      <section className="section bg-mint">
        <div className="wrap">
          <h2 className="h2 mb-8">{a.valuesTitle}</h2>
          <div className="grid gap-5 md:grid-cols-3">
            {a.values.map((v) => <div key={v.title} className="card reveal"><h3 className="font-display text-xl text-brand">{v.title}</h3><p className="mt-2 text-muted">{v.text}</p></div>)}
          </div>
        </div>
      </section>
      <JsonLd data={breadcrumbSchema(lang, [{ name: c.common.nav.home, path: "" }, { name: a.title, path: "/about" }])} />
    </>
  );
}
