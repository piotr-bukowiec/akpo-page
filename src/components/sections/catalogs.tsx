import { statSync } from "node:fs";
import path from "node:path";
import { useFormatter, useLocale, useTranslations } from "next-intl";
import { Section } from "@/components/shared/section";
import { SectionHeader } from "@/components/shared/section-header";
import { catalogFileFor, catalogs } from "@/data/catalogs";
import { CatalogCard } from "./catalog-card";

/** Size is read from public/ at build time, so replacing a PDF updates it on the next build. */
function fileSize(href: string): number {
  return statSync(path.join(process.cwd(), "public", href)).size;
}

export function Catalogs() {
  const t = useTranslations("catalogs");
  const tl = useTranslations("languages");
  const format = useFormatter();
  const locale = useLocale();

  const formatSize = (bytes: number) =>
    bytes >= 1024 * 1024
      ? format.number(bytes / (1024 * 1024), { style: "unit", unit: "megabyte", maximumFractionDigits: 1 })
      : format.number(Math.max(1, Math.round(bytes / 1024)), { style: "unit", unit: "kilobyte" });

  return (
    <Section id="catalogs" tone="muted" labelledBy="catalogs-title">
      <SectionHeader id="catalogs-title" eyebrow={t("eyebrow")} title={t("title")} description={t("description")} />
      <ul className="grid gap-6 lg:grid-cols-2">
        {catalogs.map((catalog) => {
          const file = catalogFileFor(catalog, locale);
          const title = t(`items.${catalog.id}.title`);
          const size = formatSize(fileSize(file.href));
          return (
            <li key={catalog.id}>
              <CatalogCard
                title={title}
                description={t(`items.${catalog.id}.description`)}
                cover={file.cover}
                coverAlt={t("coverAlt", { title })}
                href={file.href}
                fileInfo={`PDF · ${size}`}
                languages={t("fileLanguage", { languages: file.languages.map((l) => tl(l)).join(", ") })}
                downloadText={t("download")}
                downloadLabel={t("downloadLabel", { title, type: "PDF", size })}
              />
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
