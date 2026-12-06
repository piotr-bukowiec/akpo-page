import type { MetadataRoute } from "next";
import { locales } from "@/i18n/routing";
import { languageAlternates, localeUrl } from "@/lib/metadata";

export default function sitemap(): MetadataRoute.Sitemap {
  return locales.map((locale) => ({
    url: localeUrl(locale),
    changeFrequency: "yearly",
    priority: locale === "pl" ? 1 : 0.8,
    alternates: { languages: languageAlternates() },
  }));
}
