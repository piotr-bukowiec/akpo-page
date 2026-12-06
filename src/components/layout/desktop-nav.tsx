"use client";

import { useTranslations } from "next-intl";
import { sections } from "@/config/site";
import { useActiveSection } from "@/hooks/use-active-section";
import { cn } from "@/lib/utils";

export function DesktopNav() {
  const t = useTranslations();
  const active = useActiveSection(sections);

  return (
    <nav aria-label={t("common.mainNavigation")} className="ml-auto hidden lg:block">
      <ul className="flex items-center gap-1">
        {sections.map((id) => (
          <li key={id}>
            {/* Plain anchor: native fragment navigation + CSS smooth scroll/scroll-padding, one jump, hash updated */}
            <a
              href={`#${id}`}
              aria-current={active === id ? "location" : undefined}
              className={cn(
                "rounded-md px-3 py-2 text-sm font-medium whitespace-nowrap text-muted-foreground transition-colors hover:bg-accent hover:text-foreground",
                "aria-[current]:bg-accent aria-[current]:text-foreground",
              )}
            >
              {t(`nav.${id}`)}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
