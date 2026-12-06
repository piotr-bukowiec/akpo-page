import type messages from "../../messages/pl.json";
import type { Locale } from "./routing";

declare module "next-intl" {
  interface AppConfig {
    Locale: Locale;
    /** pl.json is the source of truth – other locales must have the same keys. */
    Messages: typeof messages;
  }
}
