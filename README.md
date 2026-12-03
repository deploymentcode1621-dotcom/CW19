# Devgiri Dental Solutions: website

Next.js (App Router) + Tailwind CSS v4 + TypeScript. English (`/en`) and Marathi (`/mr`).
Designed and developed by **CodeWinX IT Solutions** (codewinxitsolution@gmail.com).

## Updating from the first version

Delete the old `src` folder first (do not merge: `[lang]` and `[locale]` cannot both exist) and the old `.next` folder.
Copy hidden files too (`.gitignore`, `.env.example`); press Ctrl+H in the file manager to see them.

## Run it

Needs Node.js 20.9 or newer.

    npm install
    cp .env.example .env.local     # set NEXT_PUBLIC_SITE_URL to the real domain
    npm run dev                    # http://localhost:3000
    npm run build && npm start     # production

`npm run build` has not been run on this code yet (it was written without package access).
Run it once before deploying. Commit the generated `package-lock.json`.

Deploy on Vercel or any Node host. Set `NEXT_PUBLIC_SITE_URL` **before** building;
otherwise canonical links and the sitemap point to example.com.

## File structure

```
devgiri-dental/
├── public/
│   ├── images/
│   │   └── clinic-building.jpg
│   ├── logo/    # logo animation layers
│   │   ├── devgiri-logo.png
│   │   ├── frame.png
│   │   ├── gold.png
│   │   ├── navy.png
│   │   ├── sky.png
│   │   └── text.png
│   ├── icon-192.png
│   ├── icon-512.png
│   └── og-image.jpg
├── scripts/    # translation guard
│   └── check-translations.mjs
├── src/
│   ├── app/
│   │   ├── [locale]/    # /en and /mr pages
│   │   │   ├── [...rest]/    # translated 404
│   │   │   │   └── page.tsx
│   │   │   ├── about/
│   │   │   │   └── page.tsx
│   │   │   ├── contact/
│   │   │   │   └── page.tsx
│   │   │   ├── disclaimer/
│   │   │   │   └── page.tsx
│   │   │   ├── doctors/
│   │   │   │   └── page.tsx
│   │   │   ├── faq/
│   │   │   │   └── page.tsx
│   │   │   ├── health-library/
│   │   │   │   └── page.tsx
│   │   │   ├── privacy/
│   │   │   │   └── page.tsx
│   │   │   ├── services/
│   │   │   │   ├── [slug]/
│   │   │   │   │   └── page.tsx
│   │   │   │   └── page.tsx
│   │   │   ├── terms/
│   │   │   │   └── page.tsx
│   │   │   ├── tooth-timeline/
│   │   │   │   └── page.tsx
│   │   │   ├── layout.tsx
│   │   │   ├── not-found.tsx
│   │   │   └── page.tsx
│   │   ├── apple-icon.png    # iPhone icon
│   │   ├── globals.css    # colours and animation
│   │   ├── icon.png    # browser tab icon
│   │   ├── manifest.ts    # web manifest
│   │   ├── robots.ts    # robots.txt
│   │   └── sitemap.ts    # sitemap.xml
│   ├── components/    # UI, grouped by feature
│   │   ├── contact/
│   │   │   ├── AppointmentForm.tsx
│   │   │   └── MapEmbed.tsx
│   │   ├── doctors/
│   │   │   └── CareerChart.tsx
│   │   ├── health/
│   │   │   ├── CavityStages.tsx
│   │   │   └── SymptomCheck.tsx
│   │   ├── home/
│   │   │   ├── AnimatedLogo.tsx
│   │   │   ├── FaqList.tsx
│   │   │   ├── Pathway.tsx
│   │   │   ├── ToothExplorer.tsx
│   │   │   └── TreatmentFinder.tsx
│   │   ├── layout/
│   │   │   ├── ActionBar.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── Header.tsx
│   │   │   └── HtmlLang.tsx
│   │   ├── seo/
│   │   │   └── JsonLd.tsx
│   │   ├── services/
│   │   │   ├── ServiceCard.tsx
│   │   │   └── ServiceExplorer.tsx
│   │   ├── timeline/
│   │   │   ├── EruptionChart.tsx
│   │   │   └── ToothTimeline.tsx
│   │   └── ui/
│   │       ├── Icon.tsx
│   │       ├── Marquee.tsx
│   │       ├── Section.tsx
│   │       └── ToothArch.tsx
│   ├── content/    # all English + Marathi text
│   │   ├── about.json
│   │   ├── common.json
│   │   ├── contact.json
│   │   ├── doctors.json
│   │   ├── faq.json
│   │   ├── home.json
│   │   ├── legal.json
│   │   ├── notfound.json
│   │   ├── oral-health.json
│   │   ├── services.json
│   │   └── timeline.json
│   └── lib/    # site facts, language helper, SEO
│       ├── content.ts
│       ├── format.ts
│       ├── i18n.ts
│       ├── page.ts
│       ├── seo.ts
│       └── site.ts
├── .env.example
├── .gitignore
├── README.md
├── next-env.d.ts
├── next.config.ts
├── package.json
├── postcss.config.mjs
├── translations.lock.json
└── tsconfig.json
```

## Editing content and translations

All text lives in `src/content/*.json` as pairs:

    "title": { "en": "Treatments", "mr": "उपचार" }

Change **both** languages. The build stops if Marathi is missing, or if one side changed and the other did not.

    npm run check:i18n      # check
    npm run i18n:approve    # after reviewing a one-language typo fix

This is a guard, not a machine translator: a person writes the Marathi.
Have a native speaker proofread the current Marathi once.

Phones, social links, timings, email, pincode and registration numbers: `src/lib/site.ts`.
Colours: the `@theme` block in `src/app/globals.css`.
Tooth timeline ages: `src/content/timeline.json` (chart) and `src/components/timeline/ToothTimeline.tsx` (tooth map).
Two things are also typed in `src/lib/seo.ts` / content and must be updated together if you move:
the street address (`seo.ts`, `common.json`) and phone numbers quoted in `faq.json`.

## SEO included

- Static pages for both languages, unique title and description on each
- Canonical and `hreflang` (en-IN, mr-IN, x-default)
- `sitemap.xml`, `robots.txt`, web manifest, Open Graph and Twitter cards
- JSON-LD: Dentist (local business), Breadcrumb, FAQ (on the FAQ page and home)
- A page for each treatment, one H1 per page, alt text

### After launch (needed for local ranking; code alone cannot do this)

1. Google Search Console: verify the domain, submit `/sitemap.xml`.
2. Google Business Profile: claim it; use exactly the same name, address and phone as the site.
3. Keep Justdial, Facebook and Instagram details identical and link them to the site.
4. Replace the building photo with a sharp original.
5. Check Lighthouse / PageSpeed on the live URL.

No one can guarantee a particular search position.

## Dental advertising ethics: review before launch

Dentists are regulated by the **National Dental Commission** (constituted 19 March 2026), not the NMC.
Under the NDC Act's transition provisions, earlier Dentists Act regulations, including the dentists'
code of ethics, apply until replaced. That code restricts advertising and soliciting, so this site is
informational. It has **not** been legally certified.

Deliberately left out or reworded from the brochure:

- "First time in Latur" claims
- "Painless treatment" (now "attention to pain control")
- "Specialist" / "Implantologist" titles after BDS
- P.G.C.E. as a name suffix (kept as training in the profile)
- Before/after smile photos, testimonials, star ratings
- Brochure stock pictures (usage rights unknown)

Ask the Maharashtra State Dental Council or an IDA / legal adviser to review the whole site,
including the appointment buttons.

## Confirm with the clinic

- [ ] Spelling "Dr. Nilam Jadhav Panhale" (taken from online listings)
- [ ] Pincode 413531 (from a map listing title)
- [ ] Which address is current: brochure also mentions Gandhi Chowk (since 2009)
- [ ] Both numbers have WhatsApp
- [ ] Timings and State Dental Council registration numbers
- [ ] Facts on the site: three-level sterilisation, Vatech OPG, Baldus sedation unit
- [ ] Treatment page text (general information written for this site; a dentist should approve it)
- [ ] Map pin opens the right place
- [ ] A dentist approves the tooth map, cavity stages and timeline text
