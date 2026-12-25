import type { Metadata } from "next";
import PortfolioGrid from "@/src/components/portfolioPage/PortfolioGrid";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Script from "next/script";
import { Link } from "@/src/i18n/navigation";
import {
  buildPageAlternates,
  buildPageOpenGraph,
  buildPageTwitter,
  resolveCanonicalUrl,
} from "@/src/libs/seo";
import { siteConfig } from "@/src/libs/constants";
import ContactCTA from "@/src/components/layout/ContactCTA";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata.portfolio" });
  const title = t("title");
  const description = t("description");
  const alternates = buildPageAlternates(locale, "/portfolio");
  const canonicalUrl = resolveCanonicalUrl(alternates);

  return {
    title: { absolute: title },
    description,
    keywords: [
      "portafolio web",
      "proyectos Next.js",
      "React projects",
      "web development portfolio",
      "casos de éxito",
      "web design examples",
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
export default async function page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "PortfolioPage" });
  const tContact = await getTranslations({ locale, namespace: "Contact" });
  const whatsappMessage = tContact("whatsappMessage.clientGeneric", {
    page: "Portfolio",
  });
  const portfolioUrl = resolveCanonicalUrl(
    buildPageAlternates(locale, "/portfolio"),
  );

  const projectKeys = [
    "somosCriteria",
    "womenOasix",
    "raicesDeOro",
    "certixion",
    "constructora0312",
    "servicrep"
  ] as const;

  const projects = projectKeys.map((key, index) => ({
    id: index + 1,
    name: t(`projects.${key}.name`),
    description: t(`projects.${key}.description`),
    fullDescription: t(`projects.${key}.fullDescription`),
    technologies: t(`projects.${key}.technologies`).split(", "),
    image: t(`projects.${key}.image`),
    link: t(`projects.${key}.link`),
    isTrending: t(`projects.${key}.isTrending`) === "true"
  }));

  return (
    <>
      <Script
        id="json-ld-portfolio"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: t("title"),
            description: t("intro"),
            url: portfolioUrl,
            creator: {
              "@type": "Person",
              name: siteConfig.author,
              url: siteConfig.url,
            },
            mainEntity: {
              "@type": "ItemList",
              itemListElement: projects.map((project, index) => ({
                "@type": "ListItem",
                position: index + 1,
                item: {
                  "@type": "CreativeWork",
                  name: project.name,
                  description: project.description,
                  url: project.link,
                },
              })),
            },
          }),
        }}
      />
      <section className="w-full py-12 md:py-16 lg:py-24 px-4 sm:px-6 flex flex-col items-center bg-white dark:bg-[#0b1120]">
        <h1 className="text-3xl md:text-5xl font-bold mb-4 text-[#0F172A] text-center max-w-3xl">
          {t("title")}
        </h1>
        <p className="text-base md:text-lg text-[#475569] mb-8 text-center max-w-2xl leading-relaxed">
          {t("intro")}
        </p>
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {(["somosCriteria", "servicrep", "womenOasix"] as const).map((key) => (
            <a
              key={key}
              href={t(`projects.${key}.link`)}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 text-sm font-semibold text-[#0F172A] bg-white border border-[#E2E8F0] rounded-lg hover:border-[#0F766E] hover:text-[#0F766E] transition-colors"
            >
              {t(`featuredProjects.${key}`)}
            </a>
          ))}
        </div>
        <PortfolioGrid projects={projects} />

        <div className="mt-16 w-full max-w-[1120px] rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-8 md:p-12 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#0F172A]">{t("finalCta.title")}</h2>
          <p className="text-base md:text-lg text-[#475569] mb-8 max-w-2xl mx-auto">{t("finalCta.description")}</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <ContactCTA
              location="portfolio_final"
              locale={locale}
              message={whatsappMessage}
              className="px-8 py-4 bg-[#0F766E] text-white font-semibold rounded-lg border border-[#0F766E] hover:bg-[#115E59] transition-colors"
            >
              {t("finalCta.whatsapp")}
            </ContactCTA>
            <Link
              href="/services"
              locale={locale}
              className="px-8 py-4 bg-white text-[#0F172A] font-semibold rounded-lg border border-[#E2E8F0] hover:border-[#0F766E] transition-colors text-center"
            >
              {t("finalCta.services")}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
