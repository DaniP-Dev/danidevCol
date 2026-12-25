import { hasLocale } from "next-intl";
import { routing } from "./routing";

export type SupportedLocale = (typeof routing.locales)[number];

export const LOCALE_PREFERENCE_COOKIE = "ddc_locale_pref";
export const LOCALE_PREFERENCE_MAX_AGE = 60 * 60 * 24 * 90;

export function normalizeToSupportedLocale(locale: string | null | undefined): SupportedLocale | null {
  if (!locale) return null;

  const normalized = locale.trim().toLowerCase();
  if (!normalized) return null;

  if (hasLocale(routing.locales, normalized)) {
    return normalized as SupportedLocale;
  }

  const baseLocale = normalized.split("-")[0];
  if (hasLocale(routing.locales, baseLocale)) {
    return baseLocale as SupportedLocale;
  }

  return null;
}

function writeClientCookie(name: string, value: string, maxAge: number) {
  if (typeof document === "undefined") return;
  document.cookie = `${name}=${encodeURIComponent(value)}; Path=/; Max-Age=${maxAge}; SameSite=Lax`;
}

export function setLocalePreferenceCookie(locale: string) {
  const normalized = normalizeToSupportedLocale(locale);
  if (!normalized) return;
  writeClientCookie(LOCALE_PREFERENCE_COOKIE, normalized, LOCALE_PREFERENCE_MAX_AGE);
  writeClientCookie("NEXT_LOCALE", normalized, LOCALE_PREFERENCE_MAX_AGE);
}
