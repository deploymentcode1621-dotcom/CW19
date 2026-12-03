import Link from "next/link";
import { notFound } from "next/navigation";
import Icon from "@/components/ui/Icon";
import JsonLd from "@/components/seo/JsonLd";
import { PageHero } from "@/components/ui/Section";
import { serviceSlugs } from "@/lib/content";
import { loadPage } from "@/lib/page";
import { pageMeta, breadcrumbSchema } from "@/lib/seo";

type Props = { params: Promise<{ locale: string; slug: string }> };

export const generateStaticParams = () => serviceSlugs.map((slug) => ({ slug }));

async function load(params: Props["params"]) {
  const { lang, c } = await loadPage(params);
  const { slug } = await params;
  const service = c.services.items.find((s) => s.slug === slug);
  if (!service) notFound();
  return { lang, c, service };
}

export async function generateMetadata({ params }: Props) {
  const { lang, c, service } = await load(params);
  return pageMeta(lang, `/services/${service.slug}`, `${service.title} - ${c.common.city}`, service.summary);
}

export default async function ServicePage({ params }: Props) {
  const { lang, c, service } = await load(params);
  const L = c.services.labels;
  return (
    <>
      <PageHero title={service.title} text={service.summary}>
        <nav className="mb-5 flex flex-wrap gap-2 text-sm text-muted" aria-label="breadcrumb">
          <Link href={`/${lang}`}>{c.common.nav.home}</Link>/<Link href={`/${lang}/services`}>{c.services.title}</Link>/<span aria-current="page">{service.title}</span>
        </nav>
      </PageHero>
      <article className="section">
        <div className="wrap grid gap-8 lg:grid-cols-[2fr_1fr]">
          <div className="space-y-10">
            <section><h2 className="h2">{L.what}</h2><p className="mt-4 text-lg text-muted">{service.what}</p></section>
            <section>
              <h2 className="h2">{L.when}</h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">{service.when.map((x) => <li key={x} className="flex gap-3 rounded-2xl bg-mint p-4"><Icon name="tooth" className="size-5 shrink-0 text-brand" />{x}</li>)}</ul>
            </section>
            <section>
              <h2 className="h2">{L.steps}</h2>
              <ol className="mt-5 border-l-2 border-brand/20">{service.steps.map((x, i) => (
                <li key={x} className="relative pb-6 pl-8 last:pb-0"><span className="absolute top-1.5 -left-[9px] size-4 rounded-full border-4 border-white bg-brand" /><span className="sr-only">{i + 1}. </span>{x}</li>
              ))}</ol>
            </section>
          </div>
          <aside className="space-y-5">
            <div className="rounded-3xl border-l-4 border-[#e9b96a] bg-peach p-6"><h2 className="font-display text-xl">{L.care}</h2><p className="mt-2">{service.care}</p></div>
            <Link href={`/${lang}/contact#appointment`} className="btn-primary w-full justify-center">{c.common.actions.book}</Link>
            <div className="card">
              <h2 className="font-display text-xl">{L.related}</h2>
              <ul className="mt-3 space-y-2">{c.services.items.filter((s) => s.slug !== service.slug).map((s) => <li key={s.slug}><Link className="text-brand hover:underline" href={`/${lang}/services/${s.slug}`}>{s.title}</Link></li>)}</ul>
            </div>
          </aside>
        </div>
      </article>
      <JsonLd data={breadcrumbSchema(lang, [{ name: c.common.nav.home, path: "" }, { name: c.services.title, path: "/services" }, { name: service.title, path: `/services/${service.slug}` }])} />
    </>
  );
}
