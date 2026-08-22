import { routing } from "@/src/i18n/routing";
import { sitemapLastModified } from "@/src/libs/constants";
import {
  buildItemLanguageAlternates,
  buildLanguageAlternates,
  buildPillarLanguageAlternates,
} from "@/src/libs/seo";
import {
  getServiceCombinations,
  servicePillarKeys,
} from "@/src/libs/services";

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function buildHreflangLinks(languages: Record<string, string>): string[] {
  return Object.entries(languages).map(
    ([hreflang, href]) =>
      `    <xhtml:link rel="alternate" hreflang="${hreflang}" href="${escapeXml(href)}" />`,
  );
}

function buildUrlEntry(options: {
  url: string;
  lastMod: string;
  changefreq: string;
  priority: string;
  languages?: Record<string, string>;
}): string {
  const alternateLinks = options.languages
    ? buildHreflangLinks(options.languages).join("\n")
    : "";

  return [
    "  <url>",
    `    <loc>${escapeXml(options.url)}</loc>`,
    alternateLinks,
    `    <lastmod>${options.lastMod}</lastmod>`,
    `    <changefreq>${options.changefreq}</changefreq>`,
    `    <priority>${options.priority}</priority>`,
    "  </url>",
  ]
    .filter(Boolean)
    .join("\n");
}

export async function GET() {
  const homeAlternates = buildLanguageAlternates("/");
  const servicesAlternates = buildLanguageAlternates("/services");
  const portfolioAlternates = buildLanguageAlternates("/portfolio");
  const curriculumAlternates = buildLanguageAlternates("/curriculum");
  const pillarEntries = await Promise.all(
    servicePillarKeys.map(async (pillarKey) => ({
      key: pillarKey,
      alternates: await buildPillarLanguageAlternates(pillarKey),
    })),
  );
  const itemEntries = await Promise.all(
    getServiceCombinations().map(async ({ pillar, item }) => ({
      alternates: await buildItemLanguageAlternates(pillar, item),
    })),
  );

  const sitemapParts: string[] = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<?xml-stylesheet type="text/xsl" href="/sitemap.xsl"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
  ];

  for (const locale of routing.locales) {
    sitemapParts.push(
      buildUrlEntry({
        url: homeAlternates[locale],
        lastMod: sitemapLastModified.home,
        changefreq: "weekly",
        priority: "1.0",
        languages: homeAlternates,
      }),
    );
  }

  const sectionEntries: Array<{
    lastMod: string;
    changefreq: string;
    priority: string;
    languages: Record<string, string>;
  }> = [
    {
      lastMod: sitemapLastModified.services,
      changefreq: "weekly",
      priority: "0.9",
      languages: servicesAlternates,
    },
    {
      lastMod: sitemapLastModified.portfolio,
      changefreq: "weekly",
      priority: "0.9",
      languages: portfolioAlternates,
    },
    {
      lastMod: sitemapLastModified.curriculum,
      changefreq: "weekly",
      priority: "0.9",
      languages: curriculumAlternates,
    },
  ];

  for (const section of sectionEntries) {
    for (const locale of routing.locales) {
      sitemapParts.push(
        buildUrlEntry({
          url: section.languages[locale],
          lastMod: section.lastMod,
          changefreq: section.changefreq,
          priority: section.priority,
          languages: section.languages,
        }),
      );
    }
  }

  for (const pillar of pillarEntries) {
    for (const locale of routing.locales) {
      sitemapParts.push(
        buildUrlEntry({
          url: pillar.alternates[locale],
          lastMod: sitemapLastModified.servicePillars,
          changefreq: "monthly",
          priority: "0.8",
          languages: pillar.alternates,
        }),
      );
    }
  }

  for (const item of itemEntries) {
    for (const locale of routing.locales) {
      sitemapParts.push(
        buildUrlEntry({
          url: item.alternates[locale],
          lastMod: sitemapLastModified.serviceItems,
          changefreq: "monthly",
          priority: "0.7",
          languages: item.alternates,
        }),
      );
    }
  }

  sitemapParts.push("</urlset>");

  return new Response(sitemapParts.join("\n"), {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=0, must-revalidate",
    },
  });
}
