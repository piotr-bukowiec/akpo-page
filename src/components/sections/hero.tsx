import { ArrowRightIcon, AwardIcon, CogIcon, FactoryIcon, PencilRulerIcon, TruckIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { AppImage } from "@/components/shared/app-image";

const highlights = [
  { key: "experience", icon: AwardIcon },
  { key: "production", icon: FactoryIcon },
  { key: "machinery", icon: CogIcon },
  { key: "installation", icon: TruckIcon },
  { key: "custom", icon: PencilRulerIcon },
] as const;

export function Hero() {
  const t = useTranslations("hero");

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-[oklch(0.17_0.04_272)] text-white"
    >
      <AppImage
        src="/images/hero/hero.webp"
        alt={t("imageAlt")}
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover object-[70%_center]"
      />
      {/* Overlay keeps white text above WCAG AA contrast regardless of theme */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[oklch(0.17_0.04_272/0.78)] lg:bg-transparent lg:bg-[linear-gradient(90deg,oklch(0.17_0.04_272/0.94)_0%,oklch(0.17_0.04_272/0.82)_45%,oklch(0.17_0.04_272/0.25)_100%)]"
      />

      <div className="mx-auto max-w-7xl px-4 pt-20 pb-12 sm:px-6 sm:pt-28 lg:px-8 lg:pt-36 lg:pb-16">
        <div className="max-w-2xl">
          <p className="mb-5 flex items-center gap-3 text-sm font-semibold tracking-[0.18em] text-[oklch(0.84_0.09_76)] uppercase">
            <span aria-hidden className="h-px w-10 bg-[oklch(0.84_0.09_76)]" />
            {t("eyebrow")}
          </p>
          <h1 id="hero-title" className="text-4xl leading-[1.1] font-extrabold sm:text-5xl lg:text-6xl">
            {t("title")}
          </h1>
          <p className="mt-6 text-lg text-pretty text-white/85 sm:text-xl">{t("subtitle")}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button
              asChild
              size="lg"
              className="h-12 bg-white px-6 text-base text-[oklch(0.3_0.12_273)] hover:bg-white/90"
            >
              <a href="#offer">
                {t("ctaOffer")}
                <ArrowRightIcon aria-hidden />
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-12 border-white/50 bg-white/5 px-6 text-base text-white hover:bg-white/15 hover:text-white dark:border-white/50 dark:bg-white/5 dark:hover:bg-white/15"
            >
              <a href="#contact">{t("ctaContact")}</a>
            </Button>
          </div>
        </div>

        <ul
          aria-label={t("highlightsLabel")}
          className="mt-16 grid grid-cols-1 gap-x-6 gap-y-4 border-t border-white/20 pt-8 text-sm font-medium text-white/90 min-[420px]:grid-cols-2 lg:mt-24 lg:grid-cols-5"
        >
          {highlights.map(({ key, icon: Icon }) => (
            <li key={key} className="flex items-center gap-3">
              <Icon aria-hidden className="size-5 shrink-0 text-[oklch(0.84_0.09_76)]" />
              {t(`highlights.${key}`)}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
