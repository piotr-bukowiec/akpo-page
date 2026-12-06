import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { locale as rootLocale } from "next/root-params";
import { NextIntlClientProvider } from "next-intl";
import { getTranslations } from "next-intl/server";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { BackToTop } from "@/components/layout/back-to-top";
import { MotionProvider } from "@/components/providers/motion-provider";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { isLocale, locales } from "@/i18n/routing";
import { inter, montserrat } from "@/lib/fonts";
import { buildMetadata } from "@/lib/metadata";
import "../globals.css";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata(): Promise<Metadata> {
  "use cache";
  const locale = await rootLocale();
  return isLocale(locale) ? buildMetadata(locale) : {};
}

export default async function LocaleLayout({ children }: LayoutProps<"/[locale]">) {
  const locale = await rootLocale();
  if (!isLocale(locale)) notFound();
  const t = await getTranslations("common");

  return (
    <html lang={locale} suppressHydrationWarning className={`${inter.variable} ${montserrat.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <ThemeProvider>
          <NextIntlClientProvider>
            <MotionProvider>
              <TooltipProvider delayDuration={300}>
                <a
                  href="#main"
                  className="sr-only z-50 rounded-md bg-primary px-4 py-2 text-primary-foreground focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
                >
                  {t("skipToContent")}
                </a>
                <Navbar />
                <main id="main" className="flex-1">
                  {children}
                </main>
                <Footer />
                <BackToTop />
              </TooltipProvider>
            </MotionProvider>
          </NextIntlClientProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
