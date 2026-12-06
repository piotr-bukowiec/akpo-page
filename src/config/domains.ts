import { isLocale, type Locale } from "@/i18n/routing";

/**
 * Domain → locale mapping for requests without a locale prefix
 * (e.g. https://example.fr/ → /fr), used by src/proxy.ts.
 *
 * Configured with the DOMAIN_LOCALE_MAP env variable, read at runtime:
 *   DOMAIN_LOCALE_MAP="example.pl=pl,example.fr=fr"
 * Empty or unset = domain detection disabled (locale comes from the URL
 * prefix, the NEXT_LOCALE cookie or Accept-Language).
 * Host names are matched without "www." and port.
 */
export function parseDomainLocaleMap(raw: string | undefined): Record<string, Locale> {
  const map: Record<string, Locale> = {};
  for (const entry of (raw ?? "").split(",")) {
    if (!entry.trim()) continue;
    const [host, locale] = entry.split("=").map((s) => s?.trim().toLowerCase());
    if (!host || !isLocale(locale)) {
      console.error(`DOMAIN_LOCALE_MAP: ignoring invalid entry "${entry.trim()}" (expected host=locale)`);
      continue;
    }
    map[normalizeHost(host)] = locale;
  }
  return map;
}

function normalizeHost(host: string): string {
  return host
    .split(",")[0]!
    .trim()
    .toLowerCase()
    .replace(/:\d+$/, "")
    .replace(/^www\./, "");
}

const domainLocales = parseDomainLocaleMap(process.env.DOMAIN_LOCALE_MAP);

export function localeForHost(host: string | null | undefined): Locale | undefined {
  return host ? domainLocales[normalizeHost(host)] : undefined;
}
