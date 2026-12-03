import CareerChart from "@/components/doctors/CareerChart";
import Icon from "@/components/ui/Icon";
import JsonLd from "@/components/seo/JsonLd";
import { PageHero } from "@/components/ui/Section";
import { loadPage, type LocaleParams } from "@/lib/page";
import { pageMeta, breadcrumbSchema } from "@/lib/seo";
import { site } from "@/lib/site";

export async function generateMetadata({ params }: LocaleParams) {
  const { lang, c } = await loadPage(params);
  return pageMeta(lang, "/doctors", c.doctors.meta.title, c.doctors.meta.description);
}

export default async function Doctors({ params }: LocaleParams) {
  const { lang, c } = await loadPage(params);
  const d = c.doctors;
  return (
    <>
      <PageHero title={d.title} text={d.intro} />
      <section className="wrap pt-16"><CareerChart lang={lang} doctors={d} /></section>
      <section className="section">
        <div className="wrap grid gap-6 lg:grid-cols-2">
          {d.items.map((doc) => {
            const phone = site.phones.find((p) => p.id === doc.id)!;
            return (
              <article key={doc.id} className="overflow-hidden rounded-3xl border border-line">
                <header className="bg-linear-to-br from-mint to-sky p-7">
                  <h2 className="font-display text-3xl">{doc.name}</h2>
                  <p className="mt-1 font-semibold text-brand-deep">{doc.degree}</p>
                  <p className="mt-3 inline-block rounded-full bg-white px-4 py-1 text-sm">{doc.focus}</p>
                </header>
                <div className="p-7">
                  <ol className="border-l-2 border-brand/20">
                    {doc.journey.map((j) => (
                      <li key={j.text} className="relative pb-6 pl-7">
                        <span className="absolute top-1.5 -left-[9px] size-4 rounded-full border-4 border-white bg-brand" />
                        <p className="font-bold text-brand">{j.year}</p><p className="text-muted">{j.text}</p>
                      </li>
                    ))}
                  </ol>
                  {site.registration[doc.id] && <p className="mb-4 text-sm">{d.regLabel}: {site.registration[doc.id]}</p>}
                  <a href={`tel:${phone.tel}`} className="btn-ghost"><Icon name="phone" className="size-4" />{phone[lang]}</a>
                </div>
              </article>
            );
          })}
        </div>
      </section>
      <JsonLd data={breadcrumbSchema(lang, [{ name: c.common.nav.home, path: "" }, { name: d.title, path: "/doctors" }])} />
    </>
  );
}
