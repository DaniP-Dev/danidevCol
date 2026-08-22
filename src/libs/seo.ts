import type { Metadata } from "next";
import { getPathname } from "@/src/i18n/navigation";
import { routing } from "@/src/i18n/routing";
import { siteConfig } from "@/src/libs/constants";
import {
  type ServiceItemKey,
  type ServicePillarKey,
  getItemSlug,
  getPillarSlug,
} from "@/src/libs/services";

type Href = Parameters<typeof getPathname>[0]["href"];

export function absoluteUrl(pathname: string): string {
  return new URL(pathname, siteConfig.url).toString();
}

export function buildLanguageAlternates(href: Href): Record<string, string> {
  const languages = Object.fromEntries(
    routing.locales.map((locale) => [
      locale,
      absoluteUrl(getPathname({ locale, href })),
    ]),
  );

  languages["x-default"] = absoluteUrl(
    getPathname({ locale: routing.defaultLocale, href }),
  );

  return languages;
}

export function buildPageAlternates(
  locale: string,
  href: Href,
): NonNullable<Metadata["alternates"]> {
  const languages = buildLanguageAlternates(href);

  return {
    canonical: absoluteUrl(getPathname({ locale, href })),
    languages,
  };
}

export async function buildPillarLanguageAlternates(
  pillarKey: ServicePillarKey,
): Promise<Record<string, string>> {
  const languages: Record<string, string> = {};

  for (const locale of routing.locales) {
    const pillarSlug = await getPillarSlug(locale, pillarKey);
    languages[locale] = absoluteUrl(
      getPathname({ locale, href: `/services/${pillarSlug}` }),
    );
  }

  languages["x-default"] = languages[routing.defaultLocale];

  return languages;
}

export async function buildPillarAlternates(
  locale: string,
  pillarKey: ServicePillarKey,
): Promise<NonNullable<Metadata["alternates"]>> {
  const languages = await buildPillarLanguageAlternates(pillarKey);

  return {
    canonical: languages[locale] ?? languages[routing.defaultLocale],
    languages,
  };
}

export async function buildItemLanguageAlternates(
  pillarKey: ServicePillarKey,
  itemKey: ServiceItemKey,
): Promise<Record<string, string>> {
  const languages: Record<string, string> = {};

  for (const locale of routing.locales) {
    const pillarSlug = await getPillarSlug(locale, pillarKey);
    const itemSlug = await getItemSlug(locale, itemKey);
    languages[locale] = absoluteUrl(
      getPathname({
        locale,
        href: `/services/${pillarSlug}/${itemSlug}`,
      }),
    );
  }

  languages["x-default"] = languages[routing.defaultLocale];

  return languages;
}

export async function buildItemAlternates(
  locale: string,
  pillarKey: ServicePillarKey,
  itemKey: ServiceItemKey,
): Promise<NonNullable<Metadata["alternates"]>> {
  const languages = await buildItemLanguageAlternates(pillarKey, itemKey);

  return {
    canonical: languages[locale] ?? languages[routing.defaultLocale],
    languages,
  };
}

type PageSocialMetadataInput = {
  title: string;
  description: string;
  url: string;
  locale: string;
};

export function buildPageOpenGraph({
  title,
  description,
  url,
  locale,
}: PageSocialMetadataInput): NonNullable<Metadata["openGraph"]> {
  return {
    title,
    description,
    type: "website",
    locale,
    url,
    siteName: siteConfig.name,
    images: [
      {
        url: siteConfig.ogImage,
        alt: title,
      },
    ],
  };
}

export function buildPageTwitter({
  title,
  description,
}: Pick<PageSocialMetadataInput, "title" | "description">): NonNullable<
  Metadata["twitter"]
> {
  return {
    card: "summary_large_image",
    title,
    description,
    images: [siteConfig.ogImage],
  };
}

export function resolveCanonicalUrl(
  alternates: NonNullable<Metadata["alternates"]>,
): string {
  if (typeof alternates.canonical === "string") {
    return alternates.canonical;
  }

  if (alternates.canonical instanceof URL) {
    return alternates.canonical.toString();
  }

  if (
    alternates.canonical &&
    typeof alternates.canonical === "object" &&
    "url" in alternates.canonical
  ) {
    return String(alternates.canonical.url);
  }

  return siteConfig.url;
}
