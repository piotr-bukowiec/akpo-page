import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { siteUrl } from "@/config/site";
import { locales, routing, type Locale } from "@/i18n/routing";

const ogLocale: Record<Locale, string> = { pl: "pl_PL", fr: "fr_FR", en: "en_GB", de: "de_DE" };

export function localeUrl(locale: Locale): string {
  return `${siteUrl}/${locale}`;
}

/** hreflang alternates for every locale plus x-default (the unprefixed root, which auto-detects). */
export function languageAlternates(): Record<string, string> {
  return {
    ...Object.fromEntries(locales.map((l) => [l, localeUrl(l)])),
    "x-default": `${siteUrl}/`,
  };
}

export async function buildMetadata(locale: Locale): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: "meta" });
  return {
    metadataBase: new URL(siteUrl),
    title: t("title"),
    description: t("description"),
    alternates: { canonical: localeUrl(locale), languages: languageAlternates() },
    openGraph: {
      type: "website",
      siteName: "AKPO",
      title: t("title"),
      description: t("description"),
      url: localeUrl(locale),
      locale: ogLocale[locale],
      alternateLocale: routing.locales.filter((l) => l !== locale).map((l) => ogLocale[l]),
      images: [{ url: "/images/og.jpg", width: 1200, height: 630, alt: t("ogImageAlt") }],
    },
    twitter: {
      card: "summary_large_image",
      title: t("title"),
      description: t("description"),
      images: ["/images/og.jpg"],
    },
  };
}
