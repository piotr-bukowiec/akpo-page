import { useTranslations } from "next-intl";
import { Logo } from "@/components/shared/logo";
import { DesktopNav } from "./desktop-nav";
import { LanguageSwitcher } from "./language-switcher";
import { MobileNav } from "./mobile-nav";
import { ThemeToggle } from "./theme-toggle";

export function Navbar() {
  const t = useTranslations();

  return (
    <header className="sticky top-0 z-40 h-(--navbar-height) border-b bg-background/85 backdrop-blur-md supports-[backdrop-filter]:bg-background/70">
      <div className="mx-auto flex h-full max-w-7xl items-center gap-4 px-4 sm:px-6 lg:px-8">
        <a href="#top" aria-label={t("common.homeLink")} className="shrink-0 rounded-md">
          <Logo priority className="h-8 sm:h-9" />
        </a>

        <DesktopNav />

        <div className="ml-auto flex items-center gap-1 lg:ml-2">
          <LanguageSwitcher />
          <ThemeToggle />
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
