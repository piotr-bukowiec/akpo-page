import type { Locale } from "@/i18n/routing";
import type { Messages } from "next-intl";
import type { StaticImageData } from "next/image";
import doorsFrCover from "@/assets/images/catalogs/doors-fr.webp";
import doorsPlCover from "@/assets/images/catalogs/doors-pl.webp";
import shadingCover from "@/assets/images/catalogs/shading.webp";

/**
 * Downloadable catalogues. Files live in public/catalogs/ and are served
 * statically. Labels are in messages under catalogs.items.<id>.
 *
 * `files` maps a locale to the file offered on that locale; `fallback` is used
 * for locales without their own version. `languages` lists the languages of
 * each file (shown next to the download button).
 */
export type CatalogFile = {
  href: `/catalogs/${string}.pdf`;
  languages: Locale[];
  cover: StaticImageData;
};

export type Catalog = {
  id: keyof Messages["catalogs"]["items"];
  files: Partial<Record<Locale, CatalogFile>>;
  fallback: CatalogFile;
};

const doorsPl: CatalogFile = {
  href: "/catalogs/katalog-drzwi-pl.pdf",
  languages: ["pl"],
  cover: doorsPlCover,
};
const doorsFr: CatalogFile = {
  href: "/catalogs/catalogue-portes-fr.pdf",
  languages: ["fr"],
  cover: doorsFrCover,
};
const shading: CatalogFile = {
  href: "/catalogs/katalog-oslony-przeciwsloneczne-pl-fr.pdf",
  languages: ["pl", "fr"],
  cover: shadingCover,
};

export const catalogs: Catalog[] = [
  { id: "doors", files: { pl: doorsPl, fr: doorsFr }, fallback: doorsPl },
  { id: "shading", files: {}, fallback: shading },
];

export function catalogFileFor(catalog: Catalog, locale: Locale): CatalogFile {
  return catalog.files[locale] ?? catalog.fallback;
}
