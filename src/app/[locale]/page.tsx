
import { Link } from "@/src/i18n/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import Image from "next/image";
import Script from "next/script";
import { getPillarSlug, serviceCatalog } from "@/src/libs/services";
import {
  buildPageAlternates,
  buildPageOpenGraph,
  buildPageTwitter,
  resolveCanonicalUrl,
} from "@/src/libs/seo";
import ContactCTA from "@/src/components/layout/ContactCTA";

type FaqItem = {
  question: string;
  answer: string;
};

function parseFaqItems(value: unknown): FaqItem[] {
  if (!Array.isArray(value)) return [];

  return value.filter(
    (item): item is FaqItem =>
      typeof item === "object" &&
      item !== null &&
      "question" in item &&
      "answer" in item &&
      typeof item.question === "string" &&
      typeof item.answer === "string",
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const alternates = buildPageAlternates(locale, "/");
  const canonicalUrl = resolveCanonicalUrl(alternates);
  const tMetadata = await getTranslations({ locale, namespace: "Metadata.home" });
  const title = tMetadata("title");
  const description = tMetadata("description");
  const metadataKeywords = tMetadata.raw("keywords");
  const keywords = Array.isArray(metadataKeywords)
    ? metadataKeywords.filter((keyword): keyword is string => typeof keyword === "string")
    : [];

  return {
    title: { absolute: title },
    description,
    keywords,
    alternates,
    openGraph: buildPageOpenGraph({
      title,
      description,
      url: canonicalUrl,
      locale,
    }),
    twitter: buildPageTwitter({ title, description }),
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("HomePage");
  const tServices = await getTranslations("Services");
  const tContact = await getTranslations("Contact");
  const whatsappMessage = tContact("whatsappMessage.clientGeneric", {
    page: "Home",
  });
  const pillarCards = await Promise.all(
    serviceCatalog.map(async (pillar) => {
      const pillarSlug = await getPillarSlug(locale, pillar.key);
      return {
        key: pillar.key,
        href: `/services/${pillarSlug}`,
        icon: pillar.icon,
        title: tServices(`pillars.${pillar.key}.title`),
        description: tServices(`pillars.${pillar.key}.description`),
      };
    }),
  );
  const faqItems = parseFaqItems(t.raw("faq.items"));
  const processSteps = [1, 2, 3] as const;
  const processIcons = ["01", "02", "03"];

  return (
    <div className="w-full bg-white dark:bg-[#0b1120] overflow-hidden">
      {faqItems.length > 0 ? (
        <Script
          id="json-ld-faq"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: faqItems.map((item) => ({
                "@type": "Question",
                name: item.question,
                acceptedAnswer: {
                  "@type": "Answer",
                  text: item.answer,
                },
              })),
            }),
          }}
        />
      ) : null}
      {/* Hero Section */}
      <section>


        <div className="relative py-12 bg-[#F8FAFC] sm:py-16 lg:py-24 border-b border-[#E2E8F0]">
          <div className="relative px-6 mx-auto max-w-[1120px] grid grid-cols-1 lg:grid-cols-[1.08fr_0.92fr] items-center gap-10 lg:gap-12">
            <div className="max-w-xl mx-auto text-center lg:max-w-xl lg:text-left lg:mx-0">
              <h1 className="text-[32px] font-bold text-[#0F172A] sm:text-5xl xl:text-6xl leading-[1.12]">{t("hero.title")}</h1>
              <p className="mt-6 text-lg font-normal leading-7 text-[#475569] lg:max-w-md">{t("hero.subtitle")}</p>
              <p className="mt-4 text-base font-normal leading-7 text-[#475569] lg:max-w-md">{t("hero.body")}</p>

              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-center mt-8 gap-3 xl:mt-16 lg:justify-start">
                <ContactCTA
                  location="home_hero"
                  locale={locale}
                  message={whatsappMessage}
                  className="inline-flex items-center justify-center whitespace-nowrap px-6 py-3 text-sm font-semibold leading-none text-white transition-colors duration-200 bg-[#0F766E] border border-[#0F766E] rounded-lg hover:bg-[#115E59]"
                  role="button"
                >
                  {t("hero.cta")}
                </ContactCTA>

                <Link
                  href="/services"
                  locale={locale}
                  className="inline-flex items-center justify-center whitespace-nowrap px-6 py-3 text-sm font-semibold leading-none text-[#0F172A] transition-colors duration-200 bg-white border border-[#E2E8F0] rounded-lg hover:bg-[#F8FAFC]"
                  role="button"
                >
                  {t("hero.ctaSecondary")}
                </Link>

                <Link
                  href="/portfolio"
                  locale={locale}
                  className="inline-flex items-center justify-center whitespace-nowrap px-6 py-3 text-sm font-semibold leading-none text-[#0F172A] transition-colors duration-200 bg-white border border-[#E2E8F0] rounded-lg hover:bg-[#F8FAFC]"
                  role="button"
                >
                  {t("hero.ctaPortfolio")}
                </Link>
              </div>
            </div>
            <div className="hidden lg:block">
              <div className="relative overflow-hidden rounded-xl border border-[#E2E8F0] bg-white p-3 shadow-[0_16px_40px_rgba(15,23,42,0.10)]">
                <Image
                  className="h-[430px] w-full rounded-lg object-cover object-center"
                  src="/hero/hero-desktop.webp"
                  alt={t("hero.imageAlt")}
                  width={900}
                  height={700}
                  sizes="(min-width: 1024px) 42vw, 0px"
                  quality={75}
                />
              </div>
            </div>
          </div>

          <div className="mt-8 lg:hidden">
            <Image
              className="object-cover w-full h-auto"
              src="/hero/hero-mobile.webp"
              alt={t("hero.imageAlt")}
              width={1200}
              height={807}
              sizes="(max-width: 1023px) 100vw, 0px"
              quality={75}
              priority
              fetchPriority="high"
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="w-full py-16 md:py-24 px-6 bg-[#F8FAFC] border-y border-[#E2E8F0]">
        <div className="max-w-[1120px] mx-auto">
          <div className="mb-12 grid grid-cols-1 md:grid-cols-[0.7fr_1.3fr] items-end gap-6 border-b border-[#CBD5E1] pb-8">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0F172A]">
              {t("features.title")}
            </h2>
            <p className="text-lg text-[#475569] max-w-xl md:justify-self-end leading-relaxed">
              {t("features.subtitle")}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                className="floating-card p-8 rounded-xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#334155] transition-all duration-200 group hover:border-[#0F766E]"
              >
                <div className="w-12 h-12 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-center text-xl mb-5" aria-hidden="true">
                  {["✨", "⚡", "🔒", "📈", "🎨", "🛠️"][i - 1]}
                </div>
                <h3 className="text-xl font-semibold text-[#0F172A] mb-3">
                  {t(`features.feature${i}.title`)}
                </h3>
                <p className="text-[#475569] leading-relaxed">
                  {t(`features.feature${i}.description`)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="w-full py-16 md:py-24 px-6 max-w-[1120px] mx-auto">
        <div className="mb-12 grid grid-cols-1 md:grid-cols-2 items-end gap-6">
          <h2 className="text-3xl md:text-4xl font-bold text-[#0F172A]">
            {t("process.title")}
          </h2>
          <p className="text-lg text-[#475569] max-w-xl md:justify-self-end">
            {t("process.subtitle")}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {processSteps.map((step, index) => (
            <div
              key={step}
              className="floating-card relative p-8 rounded-xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#334155] before:absolute before:left-8 before:right-8 before:top-0 before:h-1 before:rounded-b-full before:bg-[#0F766E]"
            >
              <div className="w-10 h-10 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-center text-sm font-semibold text-[#0F766E] mb-5">
                {processIcons[index]}
              </div>
              <p className="text-sm font-semibold text-[#0F766E] mb-2">
                0{step}
              </p>
              <h3 className="text-xl font-semibold text-[#0F172A] mb-3">
                {t(`process.step${step}.title`)}
              </h3>
              <p className="text-[#475569] leading-relaxed">
                {t(`process.step${step}.description`)}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Services Section */}
      <section className="w-full py-16 md:py-24 px-6 max-w-[1120px] mx-auto">
        <div className="mb-12 grid grid-cols-1 md:grid-cols-2 items-end gap-6">
          <h2 className="text-3xl md:text-4xl font-bold text-[#0F172A]">
            {t("services.title")}
          </h2>
          <p className="text-lg text-[#475569] max-w-xl md:justify-self-end">
            {t("services.subtitle")}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {pillarCards.map((service) => {
            return (
              <Link
                key={service.key}
                href={service.href}
                locale={locale}
                aria-label={service.title}
                className="floating-card group relative rounded-xl overflow-hidden bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#334155] hover:border-[#0F766E] transition-all duration-200 p-8"
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-center text-xl">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-[#0F172A] group-hover:text-[#0F766E] transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-[#475569] leading-relaxed">
                    {service.description}
                  </p>
                  <div className="flex items-center text-[#0F766E] group-hover:gap-2 gap-0 transition-all" aria-hidden="true">
                    <span className="font-semibold">{t("footer.seeMore")}</span>
                    <span className="group-hover:translate-x-1 transition-transform">→</span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Stats Section */}
      <section className="w-full py-16 md:py-24 px-6 bg-[#F8FAFC] border-y border-[#E2E8F0]">
        <div className="max-w-[1120px] mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-[#0F172A] text-center mb-12">
            {t("stats.title")}
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-[#0F766E] mb-2">20+</div>
              <p className="text-[#475569]">{t("stats.projects")}</p>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-[#0F766E] mb-2">10+</div>
              <p className="text-[#475569]">{t("stats.clients")}</p>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-[#0F766E] mb-2">4+</div>
              <p className="text-[#475569]">{t("stats.experience")}</p>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-[#0F766E] mb-2">99.9%</div>
              <p className="text-[#475569]">{t("stats.uptime")}</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="w-full py-16 md:py-24 px-6 max-w-[1120px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-[0.7fr_1.3fr] gap-10 lg:gap-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#0F172A] lg:sticky lg:top-28 self-start">
            {t("faq.title")}
          </h2>
          <div className="space-y-0">
            {faqItems.map((item) => (
              <article key={item.question} className="border-t border-[#E2E8F0] py-6 first:border-t-0 first:pt-0">
                <h3 className="text-xl font-semibold text-[#0F172A] mb-3">
                  {item.question}
                </h3>
                <p className="text-[#475569] leading-relaxed">
                  {item.answer}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="w-full py-16 md:py-24 px-6 bg-[#F8FAFC] border-t border-[#E2E8F0]">
        <div className="floating-card max-w-[1120px] mx-auto grid grid-cols-1 md:grid-cols-[1.3fr_0.7fr] items-center gap-8 text-left rounded-xl border border-[#E2E8F0] dark:border-[#334155] bg-white dark:bg-[#111827] p-8 md:p-12">
          <div className="space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0F172A]">
              {t("cta.title")}
            </h2>
            <p className="text-lg text-[#475569] mx-auto">
              {t("cta.subtitle")}
            </p>
          </div>

          <ContactCTA
            location="home_final"
            locale={locale}
            message={whatsappMessage}
            className="inline-flex items-center justify-center justify-self-start md:justify-self-end px-6 md:px-8 py-4 bg-[#0F766E] text-white font-semibold text-base rounded-lg border border-[#0F766E] hover:bg-[#115E59] transition-colors"
          >
            {t("cta.button")}
          </ContactCTA>
        </div>
      </section>
    </div>
  );
}
