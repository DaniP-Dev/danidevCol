import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Script from "next/script";
import { Link } from "@/src/i18n/navigation";
import { siteConfig, socialLinks } from "@/src/libs/constants";
import {
  buildPageAlternates,
  buildPageOpenGraph,
  buildPageTwitter,
  resolveCanonicalUrl,
} from "@/src/libs/seo";
import ContactCTA from "@/src/components/layout/ContactCTA";
import ContactForm from "@/src/components/contact/ContactForm";

const experienceKeys = ["servicrep", "paraisoReal", "hackathon", "oasix"] as const;
const skillGroupKeys = [
  "frontend",
  "backend",
  "infrastructure",
  "workflows",
  "analysis",
] as const;
const educationKeys = ["diploma", "degree"] as const;
const certificationKeys = ["c1", "c2", "c3"] as const;
const worksForKeys = new Set(["servicrep", "paraisoReal", "oasix"]);

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata.curriculum" });
  const title = t("title");
  const description = t("description");
  const alternates = buildPageAlternates(locale, "/curriculum");
  const canonicalUrl = resolveCanonicalUrl(alternates);
  const metadataKeywords = t.raw("keywords");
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
  };
}

export default async function CurriculumPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("CurriculumPage");
  const tPortfolio = await getTranslations("PortfolioPage");
  const tContact = await getTranslations("Contact");
  const hiringMessage = tContact("whatsappMessage.hiring");
  const curriculumUrl = resolveCanonicalUrl(
    buildPageAlternates(locale, "/curriculum"),
  );

  const experienceEntries = experienceKeys.map((key) => {
    const portfolioKey = t.has(`experience.${key}.portfolioKey`)
      ? t(`experience.${key}.portfolioKey`)
      : "";
    const hasProjectLink =
      Boolean(portfolioKey) && tPortfolio.has(`projects.${portfolioKey}.link`);
    const projectLink = hasProjectLink
      ? tPortfolio(`projects.${portfolioKey}.link`)
      : null;

    return {
      key,
      company: t(`experience.${key}.company`),
      role: t(`experience.${key}.role`),
      date: t(`experience.${key}.date`),
      bullets: ["b1", "b2", "b3", "b4", "b5"]
        .map((bullet) =>
          t.has(`experience.${key}.bullets.${bullet}`)
            ? t(`experience.${key}.bullets.${bullet}`)
            : null,
        )
        .filter((bullet): bullet is string => Boolean(bullet)),
      projectLink,
    };
  });

  return (
    <>
      <Script
        id="json-ld-resume"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ProfilePage",
            name: t("header.name"),
            url: curriculumUrl,
            mainEntity: {
              "@type": "Person",
              name: t("header.name"),
              jobTitle: t("header.role"),
              url: siteConfig.url,
              email: siteConfig.email,
              sameAs: [socialLinks.linkedin, socialLinks.github],
              knowsAbout: [
                "Next.js",
                "React",
                "Laravel",
                "PHP",
                "WordPress",
                "Google Apps Script",
                "ISO 9001",
                "Tailwind CSS",
                "Git",
                "MySQL",
              ],
              worksFor: experienceEntries
                .filter((entry) => worksForKeys.has(entry.key))
                .map((entry) => ({
                  "@type": "Organization",
                  name: entry.company,
                  ...(entry.projectLink ? { url: entry.projectLink } : {}),
                })),
            },
          }),
        }}
      />
      <div className="min-h-screen bg-white dark:bg-[#0b1120] py-8 sm:py-16 print:bg-white print:py-0">
        <div className="mx-auto w-full max-w-[850px] bg-white border border-[#E2E8F0] rounded-xl shadow-[0_12px_36px_rgba(15,23,42,0.08)] print:border-0 print:rounded-none print:shadow-none font-sans text-[#475569] text-[13.5px] leading-snug px-4 sm:px-16 py-8 sm:py-14">

          {/* ── ENCABEZADO ── */}
          <header className="mb-8 flex flex-col items-center">
            <h1 className="text-[28px] sm:text-[36px] font-bold uppercase tracking-wide text-[#0F172A] leading-tight text-center">
              {t("header.name")}
            </h1>
            <p className="text-[14px] text-[#475569] mt-2 font-medium text-center">
              {t("header.role")}
            </p>

            <div className="flex flex-col sm:flex-row w-full justify-between items-center mt-7 text-[13px] font-medium px-0 sm:px-4 gap-4 sm:gap-0">
              <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-5">
                <ContactCTA
                  location="curriculum_header"
                  locale={locale}
                  message={hiringMessage}
                  className="flex items-center gap-2 hover:text-[#0F766E] text-[#0F766E]"
                >
                  <WhatsappIcon />
                  <span className="underline">+57 3016328564</span>
                </ContactCTA>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-center gap-2 hover:text-[#0F766E] text-[#0F766E]"
                >
                  <EmailIcon />
                  <span className="underline">{siteConfig.email}</span>
                </a>
              </div>
              <div className="flex gap-4 text-[#475569]">
                <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="hover:opacity-80"><LinkedinIcon /></a>
                <a href={socialLinks.github} target="_blank" rel="noopener noreferrer" className="hover:opacity-80"><GithubIcon /></a>
              </div>
            </div>
          </header>

          {/* ── SOBRE MÍ ── */}
          <Section title={t("sections.profile")}>
            <p className="text-justify pt-1 text-[13.5px]">
              {t("profile.text")}
            </p>
          </Section>

          {/* ── EXPERIENCIA ── */}
          <Section title={t("sections.experience")}>
            {experienceEntries.map((entry) => (
              <div key={entry.key} className="mt-4 mb-6">
                <div className="text-[14px] leading-tight">
                  <p className="font-bold">
                    <span className="text-[#0F766E]">{entry.role}</span>
                    {" | "}
                    {entry.projectLink ? (
                      <a
                        href={entry.projectLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#0F766E] underline hover:text-[#115E59]"
                      >
                        {entry.company}
                      </a>
                    ) : (
                      entry.company
                    )}
                  </p>
                  <p className="mt-1">{entry.date}</p>
                  <p className="mt-1 print:hidden">
                    <Link
                      href="/portfolio"
                      locale={locale}
                      className="text-[12px] font-semibold text-[#0F766E] underline underline-offset-2 hover:text-[#115E59]"
                    >
                      {t("portfolioLinkLabel")}
                    </Link>
                  </p>
                </div>
                <ul className="list-none space-y-1.5 mt-3">
                  {entry.bullets.map((bullet) => (
                    <li key={bullet} className="flex">
                      <Bullet />
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </Section>

          {/* ── HABILIDADES ── */}
          <Section title={t("sections.skills")}>
            <ul className="list-none space-y-1.5 mt-3">
              {skillGroupKeys.map((groupKey) => (
                <li key={groupKey} className="flex">
                  <Bullet />
                  <span>
                    <span className="font-bold">{t(`skills.${groupKey}.label`)}: </span>
                    {t(`skills.${groupKey}.items`)}
                  </span>
                </li>
              ))}
            </ul>
          </Section>

          {/* ── FORMACIÓN ── */}
          <Section title={t("sections.education")}>
            {educationKeys.map((key) => (
              <div key={key} className="mt-3 text-[14px]">
                <p className="font-bold">{t(`education.${key}.title`)}</p>
                <p className="mt-0.5">
                  {t(`education.${key}.institution`)}
                  {" | "}
                  {t(`education.${key}.date`)}
                </p>
              </div>
            ))}
            <p className="font-bold mt-4 text-[14px]">
              {t("education.certifications.title")}
            </p>
            <ul className="list-none space-y-1.5 mt-2">
              {certificationKeys.map((key) => (
                <li key={key} className="flex">
                  <Bullet />
                  <span>
                    <span className="font-bold">
                      {t(`education.certifications.items.${key}.label`)}:{" "}
                    </span>
                    {t(`education.certifications.items.${key}.detail`)}
                  </span>
                </li>
              ))}
            </ul>
          </Section>
        </div>

        {/* Hiring CTA — outside print CV card */}
        <div className="mx-auto w-full max-w-[850px] mt-8 px-4 print:hidden space-y-6">
          <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-8 md:p-10 text-center shadow-[0_8px_28px_rgba(15,23,42,0.05)]">
            <h2 className="text-2xl md:text-3xl font-bold mb-3 text-[#0F172A]">{t("finalCta.title")}</h2>
            <p className="text-base md:text-lg text-[#475569] mb-8">{t("finalCta.description")}</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <ContactCTA
                location="curriculum_final"
                locale={locale}
                message={hiringMessage}
                className="px-8 py-4 bg-[#0F766E] text-white font-semibold rounded-lg border border-[#0F766E] hover:bg-[#115E59] transition-colors"
              >
                {t("finalCta.whatsapp")}
              </ContactCTA>
              <a
                href={socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 bg-white text-[#0F172A] font-semibold rounded-lg border border-[#E2E8F0] hover:border-[#0F766E] transition-colors text-center"
              >
                {t("finalCta.linkedin")}
              </a>
            </div>
          </div>

          <ContactForm
            intent="hiring"
            locale={locale}
            location="curriculum_form"
            elevated
            className="w-full"
          />
        </div>
      </div>
    </>
  );
}

/* ── Componentes auxiliares ── */

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-7">
      <h2 className="text-[#0F172A] text-[17px] font-bold uppercase tracking-wide border-b border-[#E2E8F0] pb-2">
        {title}
      </h2>
      {children}
    </section>
  );
}

function Bullet() {
  return <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#0F766E] mt-[7px] mr-2.5 shrink-0"></span>;
}

function WhatsappIcon() {
  return (
    <svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor" stroke="none">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.086 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zm-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
    </svg>
  );
}

function EmailIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
  );
}

function GithubIcon() {
  return (
    <svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
  );
}
