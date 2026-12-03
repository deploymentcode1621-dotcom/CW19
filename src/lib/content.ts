import common from "@/content/common.json";
import home from "@/content/home.json";
import services from "@/content/services.json";
import doctors from "@/content/doctors.json";
import oralHealth from "@/content/oral-health.json";
import faq from "@/content/faq.json";
import about from "@/content/about.json";
import contact from "@/content/contact.json";
import legal from "@/content/legal.json";
import timeline from "@/content/timeline.json";
import notfound from "@/content/notfound.json";
import { localize, type Locale } from "./i18n";

const raw = { common, home, services, doctors, oralHealth, faq, about, contact, legal, timeline, notfound };

export const getContent = (lang: Locale) => localize(raw, lang);
export type Content = ReturnType<typeof getContent>;
export type Service = Content["services"]["items"][number];
export const serviceSlugs = services.items.map((s) => s.slug);
