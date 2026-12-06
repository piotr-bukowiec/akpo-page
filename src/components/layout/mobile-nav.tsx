"use client";

import { MenuIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { sections, type SectionId } from "@/config/site";
import { scrollToSection, useActiveSection } from "@/hooks/use-active-section";

export function MobileNav() {
  const t = useTranslations();
  const active = useActiveSection(sections);
  const [open, setOpen] = useState(false);
  // Section to scroll to once the Sheet has fully closed
  const pendingTarget = useRef<SectionId | null>(null);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="lg:hidden" aria-label={t("common.openMenu")}>
          <MenuIcon aria-hidden className="size-5" />
        </Button>
      </SheetTrigger>
      <SheetContent
        side="right"
        closeLabel={t("common.close")}
        className="w-[min(20rem,85vw)]"
        // Fires after the exit animation, when Radix has released its scroll lock: safe to scroll now.
        onCloseAutoFocus={(event) => {
          const id = pendingTarget.current;
          if (!id) return; // closed without choosing a link: let focus return to the hamburger
          pendingTarget.current = null;
          event.preventDefault(); // returning focus to the hamburger would cancel the smooth scroll
          scrollToSection(id);
        }}
      >
        <SheetHeader>
          <SheetTitle>{t("common.menu")}</SheetTitle>
        </SheetHeader>
        <Separator />
        <nav aria-label={t("common.mainNavigation")} className="px-2">
          <ul className="flex flex-col">
            {sections.map((id) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={active === id ? "location" : undefined}
                  onClick={(event) => {
                    // Defer the jump: scrolling now would run under the scroll lock and get cut off
                    event.preventDefault();
                    pendingTarget.current = id;
                    setOpen(false);
                  }}
                  className="block rounded-md px-3 py-3 text-base font-medium transition-colors hover:bg-accent hover:text-accent-foreground aria-[current]:bg-accent aria-[current]:text-accent-foreground"
                >
                  {t(`nav.${id}`)}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </SheetContent>
    </Sheet>
  );
}
