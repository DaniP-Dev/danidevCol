import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/src/i18n/navigation";
import { notFound, redirect } from "next/navigation";
import ContactCTA from "@/src/components/layout/ContactCTA";
import {
  generatePillarStaticParams,
  getItemSlug,
  getLegacyRedirectHref,
  getPillarItems,
  getPillarSlug,
  resolveLegacyServiceSlug,
  resolvePillarKeyBySlug,
} from "@/src/libs/services";
import {
  buildItemAlternates,
  buildPageOpenGraph,
  buildPageTwitter,
  buildPillarAlternates,
  resolveCanonicalUrl,
} from "@/src/libs/seo";

interface PageProps {
  params: Promise<{ service: string; locale: string }>;
}

export async function generateStaticParams() {
  return generatePillarStaticParams();
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { service, locale } = await params;
  const t = await getTranslations({ locale, namespace: "Services" });
  const pillarKey = await resolvePillarKeyBySlug(service);

  if (!pillarKey) {
    const legacy = resolveLegacyServiceSlug(service);
    if (legacy) {
      const title = legacy.item
        ? t(`detail.${legacy.item}.title`)
        : t(`pillars.${legacy.pillar}.title`);
      const description = legacy.item
        ? t(`detail.${legacy.item}.description`)
        : t(`pillars.${legacy.pillar}.description`);
      const alternates = legacy.item
        ? await buildItemAlternates(locale, legacy.pillar, legacy.item)
        : await buildPillarAlternates(locale, legacy.pillar);
      const canonicalUrl = resolveCanonicalUrl(alternates);

      return {
        title: { absolute: title },
        description,
        keywords: [
          t(`pillars.${legacy.pillar}.title`),
          t("pillarPage.metadata.keywords.webSolutions"),
          t("pillarPage.metadata.keywords.digitalGrowth"),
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

    return { title: { absolute: t("pillarPage.metadata.notFoundTitle") } };
  }

  const title = t("pillarPage.metadata.title", {
    pillar: t(`pillars.${pillarKey}.title`),
  });
  const description = t(`pillars.${pillarKey}.description`);
  const alternates = await buildPillarAlternates(locale, pillarKey);
  const canonicalUrl = resolveCanonicalUrl(alternates);

  return {
    title: { absolute: title },
    description,
    keywords: [
      t(`pillars.${pillarKey}.title`),
      t("pillarPage.metadata.keywords.webSolutions"),
      t("pillarPage.metadata.keywords.digitalGrowth"),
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

export default async function Page({ params }: PageProps) {
  const { service, locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "Services" });
  const pillarKey = await resolvePillarKeyBySlug(service);

  if (!pillarKey) {
    const legacy = resolveLegacyServiceSlug(service);
    if (legacy) {
      redirect(await getLegacyRedirectHref(locale, legacy));
    }
    notFound();
  }

  const pillarSlug = await getPillarSlug(locale, pillarKey);
  const tContact = await getTranslations({ locale, namespace: "Contact" });
  const whatsappMessage = tContact("whatsappMessage.clientObjective", {
    pillar: t(`pillars.${pillarKey}.title`),
  });
  const items = await Promise.all(
    getPillarItems(pillarKey).map(async (itemKey) => {
      const itemSlug = await getItemSlug(locale, itemKey);
      return {
        key: itemKey,
        href: `/services/${pillarSlug}/${itemSlug}`,
        title: t(`items.${itemKey}.title`),
        description: t(`items.${itemKey}.description`),
        label: t(`items.${itemKey}.label`),
      };
    }),
  );

  return (
    <div className="w-full bg-background">
      <section className="w-full max-w-7xl mx-auto px-4 md:px-8 py-16 md:py-24">
        <div className="max-w-4xl">
          <h1 className="text-4xl md:text-5xl font-bold text-teal-800 dark:text-teal-300 mb-4 leading-tight">
            {t(`pillars.${pillarKey}.title`)}
          </h1>
          <p className="text-xl text-teal-700 dark:text-teal-400 font-semibold mb-6">
            {t(`pillars.${pillarKey}.subtitle`)}
          </p>
          <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
            {t(`pillars.${pillarKey}.description`)}
          </p>
          <p className="mt-6 text-base text-gray-600 dark:text-gray-400">
            {t("pillarPage.socialProof")}{" "}
            <Link
              href="/portfolio"
              locale={locale}
              className="font-semibold text-teal-700 dark:text-teal-300 underline underline-offset-2 hover:text-teal-600 dark:hover:text-teal-200"
            >
              {t("pillarPage.socialProofLink")}
            </Link>
          </p>
        </div>
      </section>

      <section className="w-full bg-teal-50/50 dark:bg-[#0b111a]/50 py-16 md:py-24 border-y border-teal-100/50 dark:border-white/5">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-teal-800 dark:text-teal-300 mb-3">
              {t("pillarPage.itemsTitle")}
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              {t("pillarPage.itemsSubtitle")}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {items.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                locale={locale}
                className="rounded-2xl bg-white/70 dark:bg-white/5 p-7 border border-teal-100/40 dark:border-white/10 hover:border-teal-400/50 dark:hover:border-teal-400/50 transition-all duration-300 hover:shadow-lg hover:shadow-teal-500/10"
              >
                <p className="inline-flex px-3 py-1 mb-4 text-xs font-semibold tracking-wide uppercase rounded-full bg-teal-100 text-teal-700 dark:bg-teal-900/40 dark:text-teal-200">
                  {item.label}
                </p>
                <h3 className="text-2xl font-bold text-teal-800 dark:text-teal-300 mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                  {item.description}
                </p>
                <div className="flex items-center text-teal-600 dark:text-teal-300 font-semibold">
                  {t("pillarPage.viewService")}
                  <span className="ml-2">→</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 md:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-teal-800 dark:text-teal-300 mb-4">
            {t("pillarPage.bottomTitle")}
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
            {t("pillarPage.bottomDescription")}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <ContactCTA
              location="objective_bottom"
              locale={locale}
              message={whatsappMessage}
              className="inline-flex px-8 py-4 bg-linear-to-r from-teal-600 to-emerald-600 dark:from-teal-700 dark:to-emerald-700 text-white font-bold rounded-lg hover:shadow-lg hover:shadow-teal-500/30 transition-all duration-300"
            >
              {t("pillarPage.whatsappButton")}
            </ContactCTA>
            <Link
              href="/services"
              locale={locale}
              className="inline-flex px-8 py-4 bg-white/80 dark:bg-white/10 text-teal-800 dark:text-teal-200 font-bold rounded-lg border border-teal-200 dark:border-white/20 hover:bg-teal-50 dark:hover:bg-white/15 transition-all duration-300"
            >
              {t("pillarPage.backToPillars")}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
