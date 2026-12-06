import type { Locale } from "@/i18n/routing";

/**
 * Single source of truth for company data. Everything here is language-neutral;
 * labels (department names, "ext.", country names …) live in messages/*.json.
 *
 * Values in [square brackets] are placeholders that still need to be filled in.
 */

export type Phone = {
  /** As displayed, e.g. "+48 12 271 52 23". */
  display: string;
  /** E.164 without spaces, used for tel: links. */
  e164: string;
  /** Internal extension (dialled after a pause). */
  ext?: string;
  kind: "landline" | "mobile";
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

const HQ = "+48 12 271 52 23";
const HQ_E164 = "+48122715223";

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
    phone: { display: HQ, e164: HQ_E164, kind: "landline" } satisfies Phone,
    email: "biuro@akpo.com.pl",
  },

  contacts: [
    {
      id: "poland",
      country: "pl",
      markets: ["pl", "en", "de"],
      phones: [
        { display: HQ, e164: HQ_E164, ext: "22", kind: "landline" },
        { display: "+48 12 44 29 301", e164: "+48124429301", kind: "landline" },
        { display: "+48 501 698 180", e164: "+48501698180", kind: "mobile" },
        { display: "+48 504 777 864", e164: "+48504777864", kind: "mobile" },
        { display: "+48 515 490 551", e164: "+48515490551", kind: "mobile" },
      ],
      emails: ["biuro@akpo.com.pl"],
    },
    {
      id: "france",
      country: "fr",
      markets: ["fr"],
      phones: [
        { display: "+33 6 74 22 32 95", e164: "+33674223295", kind: "mobile" },
        { display: HQ, e164: HQ_E164, ext: "39", kind: "landline" },
        { display: HQ, e164: HQ_E164, ext: "32", kind: "landline" },
        { display: "+48 501 467 678", e164: "+48501467678", kind: "mobile" },
        { display: "+48 512 055 865", e164: "+48512055865", kind: "mobile" },
      ],
      emails: ["devis@akpo.fr"],
    },
    {
      id: "quotes",
      phones: [
        { display: HQ, e164: HQ_E164, ext: "36", kind: "landline" },
        { display: HQ, e164: HQ_E164, ext: "24", kind: "landline" },
      ],
      emails: ["oferty@akpo.com.pl"],
    },
    {
      id: "technical",
      phones: [{ display: HQ, e164: HQ_E164, ext: "24", kind: "landline" }],
      emails: ["biuro@akpo.com.pl"],
    },
    {
      id: "shading",
      phones: [
        { display: "+48 798 613 338", e164: "+48798613338", kind: "mobile" },
        { display: HQ, e164: HQ_E164, ext: "35", kind: "landline" },
      ],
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
      phones: [{ display: HQ, e164: HQ_E164, ext: "23", kind: "landline" }],
      emails: [],
    },
  ] satisfies ContactGroup[] as ContactGroup[],

  social: [
    { id: "facebook", name: "Facebook", url: "https://www.facebook.com/AKPOcom/" },
    { id: "instagram", name: "Instagram", url: "https://www.instagram.com/akpo_konstrukcje_aluminiowe/" },
    { id: "linkedin", name: "LinkedIn", url: "https://www.linkedin.com/company/akpo/" },
  ] satisfies SocialProfile[] as SocialProfile[],
} as const;

export function telHref(phone: Phone): string {
  // "," = pause before dialling the extension (supported by mobile and VoIP dialers)
  return `tel:${phone.e164}${phone.ext ? `,${phone.ext}` : ""}`;
}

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
