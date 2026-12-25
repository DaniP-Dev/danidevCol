import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Script from "next/script";
import {
  buildPageAlternates,
  buildPageOpenGraph,
  buildPageTwitter,
  resolveCanonicalUrl,
} from "@/src/libs/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata.services" });
  const title = t("title");
  const description = t("description");
  const alternates = buildPageAlternates(locale, "/services");
  const canonicalUrl = resolveCanonicalUrl(alternates);

  return {
    title: { absolute: title },
    description,
    keywords: [
      "implementaciones WordPress empresariales",
      "validación de certificados",
      "recepción documental",
      "gestión PQRS",
      "plugins WordPress a medida",
      "automatización empresarial",
    ],
    alternates,
    openGraph: buildPageOpenGraph({
      title,
      description,
      url: canonicalUrl,
      locale,
    }),
    twitter: buildPageTwitter({ title, description }),
  };
}

import { siteConfig } from "@/src/libs/constants";
import ContactCTA from "@/src/components/layout/ContactCTA";

export default async function page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Services");
  const tContact = await getTranslations("Contact");
  const whatsappMessage = tContact("whatsappMessage.clientGeneric", {
    page: "Services",
  });
  const pageAlternates = buildPageAlternates(locale, "/services");
  const servicesUrl = typeof pageAlternates.canonical === "string"
    ? pageAlternates.canonical
    : pageAlternates.canonical?.toString() ?? `${siteConfig.url}/services`;
  const modules = [
    {
      key: "validation",
      title: t("enterpriseWordPress.solutions.validation.title"),
      description: t("enterpriseWordPress.solutions.validation.description"),
      bullets: [
        t("enterpriseWordPress.solutions.validation.bullet1"),
        t("enterpriseWordPress.solutions.validation.bullet2"),
        t("enterpriseWordPress.solutions.validation.bullet3"),
      ],
    },
    {
      key: "documents",
      title: t("enterpriseWordPress.solutions.documents.title"),
      description: t("enterpriseWordPress.solutions.documents.description"),
      bullets: [
        t("enterpriseWordPress.solutions.documents.bullet1"),
        t("enterpriseWordPress.solutions.documents.bullet2"),
        t("enterpriseWordPress.solutions.documents.bullet3"),
      ],
    },
    {
      key: "pqrs",
      title: t("enterpriseWordPress.solutions.pqrs.title"),
      description: t("enterpriseWordPress.solutions.pqrs.description"),
      bullets: [
        t("enterpriseWordPress.solutions.pqrs.bullet1"),
        t("enterpriseWordPress.solutions.pqrs.bullet2"),
        t("enterpriseWordPress.solutions.pqrs.bullet3"),
      ],
    },
  ];
  const problems = [
    t("enterpriseWordPress.problem.items.files"),
    t("enterpriseWordPress.problem.items.validation"),
    t("enterpriseWordPress.problem.items.cost"),
  ];
  const steps = [
    {
      number: "01",
      title: t("enterpriseWordPress.process.step1.title"),
      description: t("enterpriseWordPress.process.step1.description"),
    },
    {
      number: "02",
      title: t("enterpriseWordPress.process.step2.title"),
      description: t("enterpriseWordPress.process.step2.description"),
    },
    {
      number: "03",
      title: t("enterpriseWordPress.process.step3.title"),
      description: t("enterpriseWordPress.process.step3.description"),
    },
  ];

  return (
    <>
      <Script
        id="json-ld-services"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ProfessionalService",
            "name": `${siteConfig.name} Implementaciones Empresariales en WordPress`,
            "description": t("enterpriseWordPress.hero.description"),
            "url": servicesUrl,
            "areaServed": "Worldwide",
            "availableLanguage": ["es", "en", "pt"],
            "serviceType": modules.map((module) => module.title)
          })
        }}
      />
      <main className="w-full bg-white dark:bg-[#0b1120]">
        <section className="border-b border-[#E2E8F0] dark:border-[#1e293b] bg-[#F8FAFC] dark:bg-[#0f172a]">
          <div className="mx-auto grid max-w-[1120px] grid-cols-1 items-center gap-10 px-6 py-16 md:py-24 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <h1 className="max-w-3xl text-4xl font-bold leading-tight text-[#0F172A] dark:text-[#F8FAFC] md:text-5xl lg:text-6xl">
                {t("enterpriseWordPress.hero.title")}
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-7 text-[#475569] dark:text-[#94a3b8]">
                {t("enterpriseWordPress.hero.description")}
              </p>
              <div className="mt-8">
                <ContactCTA
                  location="services_hero"
                  locale={locale}
                  message={whatsappMessage}
                  className="inline-flex items-center justify-center rounded-lg border border-[#0F766E] bg-[#0F766E] px-7 py-4 font-semibold text-white transition-colors hover:bg-[#115E59]"
                >
                  {t("enterpriseWordPress.hero.cta")}
                </ContactCTA>
              </div>
            </div>

            <div className="floating-card rounded-xl border border-[#E2E8F0] dark:border-[#334155] bg-white dark:bg-[#111827] p-6 md:p-8">
              <p className="text-sm font-semibold uppercase tracking-wide text-[#0F766E] dark:text-[#2dd4bf]">
                {t("enterpriseWordPress.hero.panelLabel")}
              </p>
              <p className="mt-4 text-2xl font-bold leading-snug text-[#0F172A] dark:text-[#F8FAFC]">
                {t("enterpriseWordPress.hero.panelTitle")}
              </p>
              <ul className="mt-6 space-y-3 text-[#475569] dark:text-[#94a3b8]">
                {modules.map((module) => (
                  <li key={module.key} className="flex items-start gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0F766E]" aria-hidden="true" />
                    <span>{module.title}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="bg-white dark:bg-[#0b1120] py-16 md:py-24">
          <div className="mx-auto max-w-[1120px] px-6">
            <div className="mb-10 grid items-end gap-6 border-b border-[#CBD5E1] dark:border-[#334155] pb-8 md:grid-cols-2">
              <h2 className="text-3xl font-bold text-[#0F172A] dark:text-[#F8FAFC] md:text-4xl">
                {t("enterpriseWordPress.problem.title")}
              </h2>
              <p className="max-w-xl text-lg leading-relaxed text-[#475569] dark:text-[#94a3b8] md:justify-self-end">
                {t("enterpriseWordPress.problem.description")}
              </p>
            </div>
            <div className="grid gap-6 lg:grid-cols-3">
              {problems.map((problem, index) => (
                <article key={problem} className="floating-card rounded-xl border border-[#E2E8F0] dark:border-[#334155] bg-white dark:bg-[#111827] p-7">
                  <p className="mb-4 text-sm font-bold text-[#0F766E] dark:text-[#2dd4bf]">0{index + 1}</p>
                  <p className="text-base font-semibold leading-7 text-[#0F172A] dark:text-[#F8FAFC]">{problem}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-y border-[#E2E8F0] dark:border-[#1e293b] bg-[#EEF2F6] dark:bg-[#111827] py-16 md:py-24">
          <div className="mx-auto max-w-[1120px] px-6">
            <div className="mb-10 grid items-end gap-6 md:grid-cols-2">
              <h2 className="text-3xl font-bold text-[#0F172A] dark:text-[#F8FAFC] md:text-4xl">
                {t("enterpriseWordPress.solutions.title")}
              </h2>
              <p className="max-w-xl text-lg text-[#475569] dark:text-[#94a3b8] md:justify-self-end">
                {t("enterpriseWordPress.solutions.description")}
              </p>
            </div>
            <div className="grid gap-6 lg:grid-cols-3">
              {modules.map((module) => (
                <article key={module.key} className="floating-card relative rounded-xl border border-[#E2E8F0] dark:border-[#334155] bg-white dark:bg-[#111827] p-8">
                  <span className="absolute left-8 right-8 top-0 h-1 rounded-b-full bg-[#0F766E]" aria-hidden="true" />
                  <h3 className="text-xl font-semibold text-[#0F172A] dark:text-[#F8FAFC]">{module.title}</h3>
                  <p className="mt-3 leading-7 text-[#475569] dark:text-[#94a3b8]">{module.description}</p>
                  <ul className="mt-6 space-y-3">
                    {module.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-3 text-sm leading-6 text-[#475569] dark:text-[#94a3b8]">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0F766E]" aria-hidden="true" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white dark:bg-[#0b1120] py-16 md:py-24">
          <div className="mx-auto max-w-[1120px] px-6">
            <h2 className="mb-10 text-3xl font-bold text-[#0F172A] dark:text-[#F8FAFC] md:text-4xl">
              {t("enterpriseWordPress.process.title")}
            </h2>
            <div className="grid gap-6 lg:grid-cols-3">
              {steps.map((step) => (
                <article key={step.number} className="floating-card rounded-xl border border-[#E2E8F0] dark:border-[#334155] bg-white dark:bg-[#111827] p-8">
                  <p className="text-sm font-bold text-[#0F766E] dark:text-[#2dd4bf]">{step.number}</p>
                  <h3 className="mt-4 text-xl font-semibold text-[#0F172A] dark:text-[#F8FAFC]">{step.title}</h3>
                  <p className="mt-3 leading-7 text-[#475569] dark:text-[#94a3b8]">{step.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-[#E2E8F0] dark:border-[#1e293b] bg-[#EEF2F6] dark:bg-[#111827] py-16 md:py-24">
          <div className="floating-card mx-auto grid max-w-[1120px] grid-cols-1 items-center gap-8 rounded-xl border border-[#E2E8F0] dark:border-[#334155] bg-white dark:bg-[#111827] px-6 py-10 md:grid-cols-[1.3fr_0.7fr] md:px-12">
            <div>
              <h2 className="text-3xl font-bold text-[#0F172A] dark:text-[#F8FAFC] md:text-4xl">
                {t("enterpriseWordPress.cta.title")}
              </h2>
              <p className="mt-4 max-w-2xl leading-7 text-[#475569] dark:text-[#94a3b8]">
                {t("enterpriseWordPress.cta.description")}
              </p>
            </div>
            <ContactCTA
              location="services_final"
              locale={locale}
              message={whatsappMessage}
              className="inline-flex items-center justify-center justify-self-start rounded-lg border border-[#0F766E] bg-[#0F766E] px-7 py-4 font-semibold text-white transition-colors hover:bg-[#115E59] md:justify-self-end"
            >
              {t("enterpriseWordPress.cta.button")}
            </ContactCTA>
          </div>
        </section>
      </main>
    </>
  );
}
