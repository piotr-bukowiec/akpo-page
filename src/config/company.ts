import type { Locale } from "@/i18n/routing";

/**
 * Single source of truth for company data. Everything here is language-neutral;
 * labels (department names, "ext.", country names …) live in messages/*.json.
 *
 * Values in [square brackets] are placeholders that still need to be filled in.
 */

export type Phone = {
  /** E.164, e.g. "+48122715223". Display format, tel: link and mobile/landline are derived from it
   *  (src/lib/phone.ts). */
  number: string;
  /** Internal extension (dialled after a pause). */
  ext?: string;
};

export type CountryCode = "pl" | "fr";

export type ContactGroup = {
  /** Message key under contact.groups.<id>. */
  id: "poland" | "france" | "technical" | "quotes" | "shading" | "cnc" | "accounting";
  /** Country tiles show the flag on hover and are ordered by market. */
  country?: CountryCode;
  /** Locales for which this tile is listed first and highlighted. */
  markets?: Locale[];
  phones: Phone[];
  emails: string[];
};

export type SocialProfile = {
  id: "facebook" | "instagram" | "linkedin";
  name: string;
  url: string;
};

const HQ = "+48122715223";

export const company = {
  brandName: "AKPO",
  /** Full registered name, shown in the footer together with the legal form. */
  legalName: "AKPO Konstrukcje Aluminiowe",
  legalForm: "[Legal form – Sp. z o.o. / Sp. z o.o. Sp.k.]",
  foundedYear: 2004,

  address: {
    street: "Zegartowice 160",
    postalCode: "32-415",
    city: "Raciechowice",
    /** ISO 3166-1 alpha-2; the country name is localised with Intl.DisplayNames. */
    country: "PL",
  },
  /** Opens the location in Google Maps (no embedded map, no third-party cookies). */
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=AKPO+Konstrukcje+Aluminiowe%2C+Zegartowice+160%2C+32-415+Raciechowice",

  registry: {
    nip: "7372002364",
    regon: "492954764",
    krs: "[KRS – to fill]",
    /** Optional – remove or set to undefined to hide. */
    shareCapital: "[Share capital – to fill]" as string | undefined,
  },

  /** Main contact used in the hero, metadata and structured data. */
  primary: {
    phone: { number: HQ } satisfies Phone,
    email: "biuro@akpo.com.pl",
  },

  contacts: [
    {
      id: "poland",
      country: "pl",
      markets: ["pl", "en", "de"],
      phones: [
        { number: HQ, ext: "22" },
        { number: "+48124429301" },
        { number: "+48501698180" },
        { number: "+48504777864" },
        { number: "+48515490551" },
      ],
      emails: ["biuro@akpo.com.pl"],
    },
    {
      id: "france",
      country: "fr",
      markets: ["fr"],
      phones: [
        { number: "+33674223295" },
        { number: HQ, ext: "39" },
        { number: HQ, ext: "32" },
        { number: "+48501467678" },
        { number: "+48512055865" },
      ],
      emails: ["devis@akpo.fr"],
    },
    {
      id: "quotes",
      phones: [
        { number: HQ, ext: "36" },
        { number: HQ, ext: "24" },
      ],
      emails: ["oferty@akpo.com.pl"],
    },
    {
      id: "technical",
      phones: [{ number: HQ, ext: "24" }],
      emails: ["biuro@akpo.com.pl"],
    },
    {
      id: "shading",
      phones: [{ number: "+48798613338" }, { number: HQ, ext: "35" }],
      emails: ["rolety@akpo.com.pl"],
    },
    {
      id: "cnc",
      phones: [],
      emails: ["projekty@akpo.com.pl", "color@akpo.com.pl"],
    },
    {
      id: "accounting",
      // The legacy site listed a personal mailbox here; it is intentionally not published.
      phones: [{ number: HQ, ext: "23" }],
      emails: [],
    },
  ] satisfies ContactGroup[] as ContactGroup[],

  social: [
    { id: "facebook", name: "Facebook", url: "https://www.facebook.com/AKPOcom/" },
    { id: "instagram", name: "Instagram", url: "https://www.instagram.com/akpo_konstrukcje_aluminiowe/" },
    { id: "linkedin", name: "LinkedIn", url: "https://www.linkedin.com/company/akpo/" },
  ] satisfies SocialProfile[] as SocialProfile[],
} as const;

/** Country tiles matching the locale first, then the rest in config order. */
export function contactsForLocale(locale: Locale): { group: ContactGroup; highlighted: boolean }[] {
  const matches = (g: ContactGroup) => g.markets?.includes(locale) ?? false;
  const countries = company.contacts.filter((g) => g.country);
  const highlightedId = countries.find(matches)?.id;
  const ordered = [...countries.filter(matches), ...countries.filter((g) => !matches(g))];
  return [...ordered, ...company.contacts.filter((g) => !g.country)].map((group) => ({
    group,
    highlighted: group.id === highlightedId,
  }));
}
