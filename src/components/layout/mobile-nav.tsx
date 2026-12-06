"use client";

import { MenuIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Sheet, SheetClose, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { sections } from "@/config/site";

export function MobileNav() {
  const t = useTranslations();

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="lg:hidden" aria-label={t("common.openMenu")}>
          <MenuIcon aria-hidden className="size-5" />
        </Button>
      </SheetTrigger>
      <SheetContent side="right" closeLabel={t("common.close")} className="w-[min(20rem,85vw)]">
        <SheetHeader>
          <SheetTitle>{t("common.menu")}</SheetTitle>
        </SheetHeader>
        <Separator />
        <nav aria-label={t("common.mainNavigation")} className="px-2">
          <ul className="flex flex-col">
            {sections.map((id) => (
              <li key={id}>
                <SheetClose asChild>
                  <a
                    href={`#${id}`}
                    className="block rounded-md px-3 py-3 text-base font-medium transition-colors hover:bg-accent hover:text-accent-foreground"
                  >
                    {t(`nav.${id}`)}
                  </a>
                </SheetClose>
              </li>
            ))}
          </ul>
        </nav>
      </SheetContent>
    </Sheet>
  );
}
