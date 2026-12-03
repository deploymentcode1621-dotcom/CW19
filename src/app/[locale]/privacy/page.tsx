import { PageHero } from "@/components/ui/Section";
import { loadPage, type LocaleParams } from "@/lib/page";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }: LocaleParams) {
  const { lang, c } = await loadPage(params);
  const page = c.legal.privacy;
  return pageMeta(lang, "/privacy", page.title, page.sections[0].text);
}

export default async function Page({ params }: LocaleParams) {
  const { c } = await loadPage(params);
  const page = c.legal.privacy;
  return (
    <>
      <PageHero title={page.title} />
      <section className="section">
        <div className="wrap max-w-3xl! space-y-8">
          {page.sections.map((s) => <div key={s.title}><h2 className="h2">{s.title}</h2><p className="mt-3 text-muted">{s.text}</p></div>)}
        </div>
      </section>
    </>
  );
}
