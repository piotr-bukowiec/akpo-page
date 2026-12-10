import { useTranslations } from "next-intl";
import { Section } from "@/components/shared/section";
import { SectionHeader } from "@/components/shared/section-header";
import { catalogs } from "@/data/catalogs";
import { CatalogCard } from "./catalog-card";
import { CatalogDownload } from "./catalog-download";

export function Catalogs() {
  const t = useTranslations("catalogs");
  const tl = useTranslations("languages");

  return (
    <Section id="catalogs" tone="muted" labelledBy="catalogs-title">
      <SectionHeader id="catalogs-title" eyebrow={t("eyebrow")} title={t("title")} description={t("description")} />
      <ul className="grid gap-6 lg:grid-cols-2">
        {catalogs.map((catalog) => {
          const title = t(catalog.titleKey);
          const languages = t("fileLanguage", { languages: catalog.languages.map((l) => tl(l)).join(", ") });
          return (
            <li key={catalog.id}>
              <CatalogCard
                title={title}
                description={t(catalog.descriptionKey)}
                cover={catalog.thumbnail}
                coverAlt={t("coverAlt", { title })}
              >
                <CatalogDownload catalog={catalog} title={title} languages={languages} />
              </CatalogCard>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
