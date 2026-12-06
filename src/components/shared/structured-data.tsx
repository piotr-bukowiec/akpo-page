import { useLocale, useTranslations } from "next-intl";
import { company } from "@/config/company";
import { localeUrl } from "@/lib/metadata";

/** schema.org LocalBusiness data for search engines. */
export function StructuredData() {
  const locale = useLocale();
  const t = useTranslations("meta");
  const data = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: company.legalName,
    description: t("description"),
    url: localeUrl(locale),
    image: new URL("/images/og.jpg", localeUrl(locale)).toString(),
    telephone: company.primary.phone.number,
    email: company.primary.email,
    foundingDate: String(company.foundedYear),
    taxID: company.registry.nip,
    address: {
      "@type": "PostalAddress",
      streetAddress: company.address.street,
      postalCode: company.address.postalCode,
      addressLocality: company.address.city,
      addressCountry: company.address.country,
    },
    hasMap: company.mapsUrl,
    sameAs: company.social.map((s) => s.url),
  };

  return (
    <script
      type="application/ld+json"
      // JSON.stringify output with "<" escaped cannot break out of the script tag
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
