"use client";

import { ChevronDownIcon } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Flag, type FlagCode } from "@/components/shared/flag";
import { Link } from "@/i18n/navigation";
import { locales, type Locale } from "@/i18n/routing";

const flagFor: Record<Locale, FlagCode> = { pl: "pl", fr: "fr", en: "gb", de: "de" };

export function LanguageSwitcher() {
  const locale = useLocale();
  const t = useTranslations();
  const current = t(`languages.${locale}`);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          className="gap-2 px-2"
          aria-label={t("common.changeLanguage", { language: current })}
        >
          <Flag code={flagFor[locale]} />
          <span className="hidden text-sm font-medium uppercase sm:inline">{locale}</span>
          <ChevronDownIcon aria-hidden className="size-3.5 opacity-60" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-40">
        {locales.map((l) => (
          <DropdownMenuItem key={l} asChild className="gap-3">
            {/* Single-page site: every locale has one page. Prefetched (incl. locale-specific content) so switching is instant. */}
            <Link
              href="/"
              locale={l}
              prefetch
              // Same page in another language: stay where the reader is
              scroll={false}
              lang={l}
              hrefLang={l}
              aria-current={l === locale ? "true" : undefined}
            >
              <Flag code={flagFor[l]} />
              <span className={l === locale ? "font-semibold" : undefined}>{t(`languages.${l}`)}</span>
            </Link>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
