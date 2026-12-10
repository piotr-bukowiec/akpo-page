import { ExternalLinkIcon, FileTextIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { catalogUrl, type Catalog } from "@/data/catalogs";
import { CatalogUnavailableButton } from "./catalog-unavailable-button";

type CatalogDownloadProps = {
  catalog: Catalog;
  title: string;
  /** e.g. "Język: Polski, Français" */
  languages: string;
};

/**
 * File info + button that opens the PDF from external storage in a new tab (the browser's own PDF
 * viewer, no forced download). Without NEXT_PUBLIC_STORAGE_URL the button is rendered disabled instead
 * of a broken link. No request is made to check the file.
 */
export function CatalogDownload({ catalog, title, languages }: CatalogDownloadProps) {
  const t = useTranslations("catalogs");
  const href = catalogUrl(catalog);

  return (
    <>
      <p className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground sm:mt-4 sm:gap-2 sm:text-sm">
        <FileTextIcon aria-hidden className="size-3.5 shrink-0 text-gold sm:size-4" />
        <span>PDF</span>
      </p>
      <p className="mt-0.5 text-xs text-muted-foreground sm:mt-1 sm:text-sm">{languages}</p>
      {href ? (
        <Button asChild className="mt-3 self-start sm:mt-6">
          <a href={href} target="_blank" rel="noopener noreferrer" aria-label={t("openLabel", { title })}>
            <ExternalLinkIcon aria-hidden />
            {t("open")}
          </a>
        </Button>
      ) : (
        <CatalogUnavailableButton text={t("open")} tooltip={t("unavailable")} />
      )}
    </>
  );
}
