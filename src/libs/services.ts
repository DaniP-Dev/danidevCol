import { routing } from "@/src/i18n/routing";

export const servicePillarKeys = [
  "automatizacionInterna",
  "desarrolloWeb",
  "infraestructura",
] as const;

export type ServicePillarKey = (typeof servicePillarKeys)[number];

export const serviceItemKeys = [
  "googleWorkspace",
  "plataformasOperacion",
  "gestionDocumental",
  "consultoriaIa",
  "webPersonalizada",
  "pasarelasPago",
  "performanceWeb",
  "servidoresCloud",
  "retencionMensual",
  "seoTecnicoLocal",
] as const;

export type ServiceItemKey = (typeof serviceItemKeys)[number];

export interface ServiceCatalogEntry {
  key: ServicePillarKey;
  icon: string;
  items: readonly ServiceItemKey[];
}

export const serviceCatalog: readonly ServiceCatalogEntry[] = [
  {
    key: "automatizacionInterna",
    icon: "⚙️",
    items: [
      "googleWorkspace",
      "plataformasOperacion",
      "gestionDocumental",
      "consultoriaIa",
    ],
  },
  {
    key: "desarrolloWeb",
    icon: "🌐",
    items: ["webPersonalizada", "pasarelasPago", "performanceWeb"],
  },
  {
    key: "infraestructura",
    icon: "☁️",
    items: ["servidoresCloud", "retencionMensual", "seoTecnicoLocal"],
  },
] as const;

export type LegacyRedirectTarget = {
  pillar: ServicePillarKey;
  item?: ServiceItemKey;
};

type ServiceMessageShape = {
  Services: {
    pillars: Record<ServicePillarKey, { slug: string }>;
    items: Record<ServiceItemKey, { slug: string }>;
  };
};

const legacyFirstSegmentRedirects: Record<string, LegacyRedirectTarget> = {
  presenciaimpacto: { pillar: "desarrolloWeb" },
  "presencia-impacto": { pillar: "desarrolloWeb" },
  "presence-impact": { pillar: "desarrolloWeb" },
  "presenca-impacto": { pillar: "desarrolloWeb" },
  autogestioncontenido: { pillar: "desarrolloWeb", item: "webPersonalizada" },
  "autogestion-contenido": { pillar: "desarrolloWeb", item: "webPersonalizada" },
  "content-management": { pillar: "desarrolloWeb", item: "webPersonalizada" },
  "autogestao-conteudo": { pillar: "desarrolloWeb", item: "webPersonalizada" },
  ecommerce: { pillar: "desarrolloWeb" },
  existingprojects: { pillar: "desarrolloWeb" },
  "mejoras-web-sitios": { pillar: "desarrolloWeb" },
  "existing-projects": { pillar: "desarrolloWeb" },
  "melhorias-web-sites": { pillar: "desarrolloWeb" },
  newprojects: { pillar: "desarrolloWeb" },
  "desarrollo-desde-cero": { pillar: "desarrolloWeb" },
  "new-projects": { pillar: "desarrolloWeb" },
  "desenvolvimento-do-zero": { pillar: "desarrolloWeb" },
};

const legacyFromScratchSlugs = new Set([
  "fromscratch",
  "desde-cero",
  "from-scratch",
  "do-zero",
]);

const legacyExistingSlugs = new Set([
  "existingproject",
  "proyecto-existente",
  "existing-project",
  "projeto-existente",
]);

const oldPresenceSlugs = new Set([
  "presenciaimpacto",
  "presencia-impacto",
  "presence-impact",
  "presenca-impacto",
]);

const oldAutogestionSlugs = new Set([
  "autogestioncontenido",
  "autogestion-contenido",
  "content-management",
  "autogestao-conteudo",
]);

const oldEcommerceSlugs = new Set(["ecommerce"]);

const oldAutomationSlugs = new Set([
  "automatizacioninterna",
  "automatizacion-interna",
  "internal-automation",
  "automacao-interna",
]);

function normalizeSlug(value: string): string {
  return decodeURIComponent(value)
    .trim()
    .toLowerCase()
    .replace(/^\/+|\/+$/g, "");
}

function isLegacyScenarioSlug(value: string): boolean {
  return legacyFromScratchSlugs.has(value) || legacyExistingSlugs.has(value);
}

async function getServicesMessages(locale: string): Promise<ServiceMessageShape["Services"]> {
  const messages = (await import(`../../messages/${locale}.json`))
    .default as ServiceMessageShape;
  return messages.Services;
}

export async function getPillarSlug(
  locale: string,
  pillarKey: ServicePillarKey,
): Promise<string> {
  const services = await getServicesMessages(locale);
  return services.pillars[pillarKey].slug;
}

export async function getItemSlug(
  locale: string,
  itemKey: ServiceItemKey,
): Promise<string> {
  const services = await getServicesMessages(locale);
  return services.items[itemKey].slug;
}

export async function resolvePillarKeyBySlug(
  rawSlug: string,
): Promise<ServicePillarKey | undefined> {
  const target = normalizeSlug(rawSlug);

  const keyMatch = servicePillarKeys.find(
    (pillarKey) => normalizeSlug(pillarKey) === target,
  );
  if (keyMatch) {
    return keyMatch;
  }

  for (const locale of routing.locales) {
    const services = await getServicesMessages(locale);
    const matched = servicePillarKeys.find(
      (pillarKey) => normalizeSlug(services.pillars[pillarKey].slug) === target,
    );

    if (matched) {
      return matched;
    }
  }

  return undefined;
}

export async function resolveItemKeyBySlug(
  rawSlug: string,
): Promise<ServiceItemKey | undefined> {
  const target = normalizeSlug(rawSlug);

  const keyMatch = serviceItemKeys.find(
    (itemKey) => normalizeSlug(itemKey) === target,
  );
  if (keyMatch) {
    return keyMatch;
  }

  for (const locale of routing.locales) {
    const services = await getServicesMessages(locale);
    const matched = serviceItemKeys.find(
      (itemKey) => normalizeSlug(services.items[itemKey].slug) === target,
    );

    if (matched) {
      return matched;
    }
  }

  return undefined;
}

export function resolveLegacyServiceSlug(rawSlug: string): LegacyRedirectTarget | undefined {
  return legacyFirstSegmentRedirects[normalizeSlug(rawSlug)];
}

export function resolveLegacyItemRedirect(
  rawServiceSlug: string,
  rawItemSlug: string,
): LegacyRedirectTarget | undefined {
  const serviceSlug = normalizeSlug(rawServiceSlug);
  const itemSlug = normalizeSlug(rawItemSlug);

  if (!isLegacyScenarioSlug(itemSlug)) {
    return undefined;
  }

  if (oldPresenceSlugs.has(serviceSlug)) {
    return {
      pillar: "desarrolloWeb",
      item: legacyExistingSlugs.has(itemSlug) ? "performanceWeb" : "webPersonalizada",
    };
  }

  if (oldAutogestionSlugs.has(serviceSlug)) {
    return { pillar: "desarrolloWeb", item: "webPersonalizada" };
  }

  if (oldEcommerceSlugs.has(serviceSlug)) {
    return { pillar: "desarrolloWeb", item: "performanceWeb" };
  }

  if (oldAutomationSlugs.has(serviceSlug)) {
    return { pillar: "automatizacionInterna", item: "plataformasOperacion" };
  }

  return undefined;
}

export function isValidPillarItemCombination(
  pillar: ServicePillarKey,
  item: ServiceItemKey,
): boolean {
  const entry = serviceCatalog.find((catalogItem) => catalogItem.key === pillar);
  return Boolean(entry?.items.includes(item));
}

export function getServiceCombinations(): Array<{
  pillar: ServicePillarKey;
  item: ServiceItemKey;
}> {
  return serviceCatalog.flatMap((entry) =>
    entry.items.map((item) => ({
      pillar: entry.key,
      item,
    })),
  );
}

export function getPillarItems(pillarKey: ServicePillarKey): readonly ServiceItemKey[] {
  return serviceCatalog.find((entry) => entry.key === pillarKey)?.items ?? [];
}

export async function getLegacyRedirectHref(
  locale: string,
  target: LegacyRedirectTarget,
): Promise<string> {
  const pillarSlug = await getPillarSlug(locale, target.pillar);
  if (!target.item) {
    return `/services/${pillarSlug}`;
  }

  const itemSlug = await getItemSlug(locale, target.item);
  return `/services/${pillarSlug}/${itemSlug}`;
}

export async function generatePillarStaticParams(): Promise<
  Array<{ locale: string; service: string }>
> {
  const params: Array<{ locale: string; service: string }> = [];

  for (const locale of routing.locales) {
    for (const pillarKey of servicePillarKeys) {
      params.push({
        locale,
        service: await getPillarSlug(locale, pillarKey),
      });
    }
  }

  return params;
}

export async function generateItemStaticParams(): Promise<
  Array<{ locale: string; service: string; item: string }>
> {
  const params: Array<{ locale: string; service: string; item: string }> = [];

  for (const locale of routing.locales) {
    for (const { pillar, item } of getServiceCombinations()) {
      params.push({
        locale,
        service: await getPillarSlug(locale, pillar),
        item: await getItemSlug(locale, item),
      });
    }
  }

  return params;
}
