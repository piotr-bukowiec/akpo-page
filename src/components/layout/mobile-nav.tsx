"use client";

import { MenuIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { sections } from "@/config/site";
import { scrollToSection, useActiveSection } from "@/hooks/use-active-section";

export function MobileNav() {
  const t = useTranslations();
  const active = useActiveSection(sections);
  const [open, setOpen] = useState(false);
  // Set when the menu closes because a link was chosen (focus then stays with the target section)
  const navigated = useRef(false);

  return (
    // Non-modal: no scroll lock, so a link closes the menu and the smooth scroll starts on the same tap.
    // Escape, a click outside and the close button still close it; Tab moves through it normally.
    <Sheet open={open} onOpenChange={setOpen} modal={false}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="lg:hidden" aria-label={t("common.openMenu")}>
          <MenuIcon aria-hidden className="size-5" />
        </Button>
      </SheetTrigger>
      <SheetContent
        side="right"
        closeLabel={t("common.close")}
        className="w-[min(20rem,85vw)]"
        onCloseAutoFocus={(event) => {
          if (!navigated.current) return; // closed without choosing a link: focus returns to the hamburger
          navigated.current = false;
          event.preventDefault(); // returning focus to the hamburger would interrupt the smooth scroll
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
                    event.preventDefault();
                    navigated.current = true;
                    setOpen(false);
                    scrollToSection(id);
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
