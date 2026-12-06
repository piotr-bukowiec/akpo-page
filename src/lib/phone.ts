import { parsePhoneNumberWithError } from "libphonenumber-js/max";
import type { Phone } from "@/config/company";

export type FormattedPhone = {
  /** International format, e.g. "+48 12 271 52 23". */
  display: string;
  /** "tel:+48122715223" or, with an extension, "tel:+48122715223,22" – the comma makes the dialer
   *  pause and then dial the extension automatically. */
  href: string;
  kind: "mobile" | "landline";
};

/**
 * Display text, tel: link and line type of a phone, all derived from its E.164 number
 * (libphonenumber-js). Server-only in practice: the full metadata never reaches the client bundle.
 * Throws at build time for an invalid number.
 */
export function formatPhone({ number, ext }: Phone): FormattedPhone {
  const parsed = parsePhoneNumberWithError(number);
  return {
    display: parsed.formatInternational(),
    href: `tel:${parsed.number}${ext ? `,${ext}` : ""}`,
    kind: parsed.getType() === "MOBILE" ? "mobile" : "landline",
  };
}
