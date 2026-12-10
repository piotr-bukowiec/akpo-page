import type { Messages } from "next-intl";
import type { StaticImageData } from "next/image";
import doorsPlCover from "@/assets/images/catalogs/doors-pl.webp";
import shadingCover from "@/assets/images/catalogs/shading.webp";
import type { Locale } from "@/i18n/routing";

/**
 * PDF catalogues. The files are hosted on external object storage (Cloudflare R2) under
 * NEXT_PUBLIC_STORAGE_URL and linked directly – the app never serves them itself.
 * Labels are in messages under catalogs.items.<id>.
 */
type CatalogId = keyof Messages["catalogs"]["items"];

export type Catalog = {
  id: CatalogId;
  /** Object key in the storage bucket, the same file for every locale. */
  filename: string;
  /** Languages contained in the file, shown next to the button. */
  languages: Locale[];
  thumbnail: StaticImageData;
  /** Keys in the `catalogs` messages namespace. */
  titleKey: `items.${CatalogId}.title`;
  descriptionKey: `items.${CatalogId}.description`;
};

export const catalogs: Catalog[] = [
  {
    id: "doors",
    filename: "katalog-drzwi-pl-fr.pdf",
    languages: ["pl", "fr"],
    thumbnail: doorsPlCover,
    titleKey: "items.doors.title",
    descriptionKey: "items.doors.description",
  },
  {
    id: "shading",
    filename: "oslony-przeciwsloneczne-pl-fr.pdf",
    languages: ["pl", "fr"],
    thumbnail: shadingCover,
    titleKey: "items.shading.title",
    descriptionKey: "items.shading.description",
  },
];

/**
 * Public base URL of the storage bucket, without a trailing slash, or undefined when not configured.
 * NEXT_PUBLIC_* is inlined at build time, so it must be set when running `bun run build`.
 */
const storageUrl = process.env.NEXT_PUBLIC_STORAGE_URL?.trim().replace(/\/$/, "") || undefined;

/** Absolute URL of the catalogue PDF, or null when NEXT_PUBLIC_STORAGE_URL is missing. */
export function catalogUrl(catalog: Catalog): string | null {
  return storageUrl ? `${storageUrl}/${catalog.filename}` : null;
}
