import Link from "next/link";
import Image from "next/image";
import AnimatedLogo from "@/components/home/AnimatedLogo";
import FaqList from "@/components/home/FaqList";
import Pathway from "@/components/home/Pathway";
import ToothExplorer from "@/components/home/ToothExplorer";
import TreatmentFinder from "@/components/home/TreatmentFinder";
import ServiceCard from "@/components/services/ServiceCard";
import Icon from "@/components/ui/Icon";
import Marquee from "@/components/ui/Marquee";
import { SectionHead } from "@/components/ui/Section";
import { num } from "@/lib/format";
import { loadPage, type LocaleParams } from "@/lib/page";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export async function generateMetadata({ params }: LocaleParams) {
  const { lang, c } = await loadPage(params);
  return pageMeta(lang, "", c.home.meta.title, c.home.meta.description);
}

export default async function Home({ params }: LocaleParams) {
  const { lang, c } = await loadPage(params);
  const { home, common, services } = c;
  const bento = ["root-canal-treatment", "dental-implants", "childrens-dentistry", "dentures", "digital-xray-opg", "crowns-smile-designing", "gum-and-oral-surgery"]
    .map((slug) => services.items.find((s) => s.slug === slug)!);
  const tints = ["bg-mint!", "bg-sky!", "bg-peach!", "bg-lilac!"];

  return (
    <>
      <section className="hero-bg relative overflow-hidden">
        <span aria-hidden="true" className="blob top-10 -left-16 size-72 bg-mint" />
        <span aria-hidden="true" className="blob right-0 bottom-0 size-80 bg-lilac [animation-delay:-6s]" />
        <div className="wrap relative grid items-center gap-10 py-12 md:py-20 lg:grid-cols-[1.05fr_1fr]">
          <div className="stagger">
            <p className="eyebrow">{home.hero.eyebrow}</p>
            <h1 className="font-display text-4xl leading-[1.25] sm:text-5xl lg:text-6xl">{home.hero.title}</h1>
            <p className="mt-5 max-w-xl text-lg text-muted">{home.hero.text}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={`/${lang}/contact#appointment`} className="btn-primary">{common.actions.book}<Icon name="arrow" className="size-4" /></Link>
              <a href={`tel:${site.phones[0].tel}`} className="btn-ghost"><Icon name="phone" className="size-4" />{site.phones[0][lang]}</a>
            </div>
          </div>
          <div className="float rounded-[3rem] border border-white bg-white/80 p-6 shadow-2xl shadow-brand/10 backdrop-blur sm:p-10">
            <AnimatedLogo alt={common.brand} />
            <div className="mt-4 flex flex-wrap justify-between gap-2 border-t border-line pt-4 text-sm font-semibold text-brand-deep">
              <span>{common.since}</span><span>{common.motto}</span>
            </div>
          </div>
        </div>
        <dl className="wrap relative grid grid-cols-2 gap-3 pb-10 lg:grid-cols-4">
          {home.stats.map((s, i) => (
            <div key={s.label} className={`reveal flex flex-col rounded-3xl p-5 ${["bg-mint", "bg-sky", "bg-peach", "bg-lilac"][i]}`}>
              <dt className="order-2 text-sm text-muted">{s.label}</dt>
              <dd className="font-display text-3xl text-brand-deep md:text-4xl">{num(s.value, lang)}</dd>
            </div>
          ))}
        </dl>
      </section>

      <Marquee items={services.items.map((s) => s.title)} pause={common.actions.pause} play={common.actions.play} />

      <section className="section">
        <div className="wrap">
          <SectionHead {...home.explorer} />
          <ToothExplorer lang={lang} data={home.explorer} services={services.items.map(({ slug, title }) => ({ slug, title }))} />
        </div>
      </section>

      <section className="section bg-sky/60">
        <div className="wrap">
          <SectionHead {...home.finder} />
          <TreatmentFinder lang={lang} data={home.finder} services={services.items} />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHead {...home.services} />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {bento.map((s, i) => <ServiceCard key={s.slug} lang={lang} s={s} more={common.actions.readMore} wide={i === 0} tint={tints[i % 4]} />)}
          </div>
          <Link href={`/${lang}/services`} className="btn-ghost mt-8">{common.actions.allServices}<Icon name="arrow" className="size-4" /></Link>
        </div>
      </section>

      <section className="section bg-mint/50">
        <div className="wrap">
          <SectionHead eyebrow={home.journey.eyebrow} title={home.journey.title} />
          <Pathway lang={lang} steps={home.journey.steps} />
        </div>
      </section>

      <section className="section">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_2fr]">
          <figure className="reveal self-start overflow-hidden rounded-[2.5rem] border-8 border-white shadow-xl shadow-brand/10">
            <Image src="/images/clinic-building.jpg" alt={c.about.photoAlt} width={692} height={1008} sizes="(min-width: 1024px) 33vw, 100vw" className="h-auto w-full" />
          </figure>
          <div>
            <SectionHead eyebrow={home.tech.eyebrow} title={home.tech.title} />
            <ul className="grid gap-4 sm:grid-cols-2">
              {home.tech.items.map((x) => (
                <li key={x.title} className="reveal panel p-5! transition hover:-translate-y-1">
                  <h3 className="flex items-start gap-2 font-semibold text-brand-deep"><Icon name="shield" className="size-5 shrink-0" />{x.title}</h3>
                  <p className="mt-2 text-muted">{x.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="wrap">
        <div className="reveal grid items-center gap-5 rounded-[2.5rem] bg-peach p-8 md:grid-cols-[1fr_auto] md:p-12">
          <div><h2 className="h2">{home.promo.title}</h2><p className="mt-2 text-muted">{home.promo.text}</p></div>
          <Link href={`/${lang}/tooth-timeline`} className="btn-primary justify-center">{home.promo.button}<Icon name="arrow" className="size-4" /></Link>
        </div>
      </section>

      <section className="section">
        <div className="wrap max-w-3xl!">
          <h2 className="h2 mb-6">{c.faq.title}</h2>
          <FaqList items={c.faq.items.slice(0, 4)} />
          <Link href={`/${lang}/faq`} className="btn-ghost mt-4">{common.actions.readMore} →</Link>
        </div>
      </section>

      <section className="wrap pb-16">
        <div className="reveal hero-bg rounded-[2.5rem] border border-line p-8 text-center md:p-14">
          <h2 className="font-display text-3xl md:text-4xl">{home.cta.title}</h2>
          <p className="mt-3 text-muted">{home.cta.text}</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link href={`/${lang}/contact#appointment`} className="btn-primary">{common.actions.book}</Link>
            {site.phones.map((p) => <a key={p.tel} href={`tel:${p.tel}`} className="btn-ghost"><Icon name="phone" className="size-4" />{p[lang]}</a>)}
          </div>
        </div>
      </section>
    </>
  );
}
