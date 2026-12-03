import AppointmentForm from "@/components/contact/AppointmentForm";
import Icon from "@/components/ui/Icon";
import JsonLd from "@/components/seo/JsonLd";
import MapEmbed from "@/components/contact/MapEmbed";
import { PageHero } from "@/components/ui/Section";
import { loadPage, type LocaleParams } from "@/lib/page";
import { pageMeta, breadcrumbSchema } from "@/lib/seo";
import { site, mapsLink } from "@/lib/site";

export async function generateMetadata({ params }: LocaleParams) {
  const { lang, c } = await loadPage(params);
  return pageMeta(lang, "/contact", c.contact.meta.title, c.contact.meta.description);
}

export default async function Contact({ params }: LocaleParams) {
  const { lang, c } = await loadPage(params);
  const t = c.contact;
  return (
    <>
      <PageHero title={t.title} text={t.intro} />
      <section className="section">
        <div className="wrap grid items-start gap-8 lg:grid-cols-2">
          <div className="space-y-5">
            <div className="card">
              <h2 className="eyebrow">{t.addressLabel}</h2>
              <p className="text-lg">{c.common.address}</p>
              <a href={mapsLink} target="_blank" rel="noopener noreferrer" className="btn-ghost mt-4"><Icon name="pin" className="size-4" />{c.common.actions.directions}</a>
            </div>
            <div className="card">
              <h2 className="eyebrow">{t.phoneLabel}</h2>
              {site.phones.map((p) => (
                <a key={p.tel} href={`tel:${p.tel}`} className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line py-3 last:border-0">
                  <span>{c.doctors.items.find((d) => d.id === p.id)?.name}</span><span className="text-xl font-bold text-brand">{p[lang]}</span>
                </a>
              ))}
              <p className="mt-4 text-sm text-muted">{t.hoursLabel}: {site.hours[lang] || t.hoursUnknown}</p>
            </div>
            <MapEmbed map={t.map} />
          </div>
          <div id="appointment" className="scroll-mt-24"><AppointmentForm form={t.form} doctors={c.doctors.items} /></div>
        </div>
      </section>
      <JsonLd data={breadcrumbSchema(lang, [{ name: c.common.nav.home, path: "" }, { name: t.title, path: "/contact" }])} />
    </>
  );
}
