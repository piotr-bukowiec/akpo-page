import { ArrowRightIcon, AwardIcon, CogIcon, FactoryIcon, PencilRulerIcon, TruckIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import ExportedImage from "next-image-export-optimizer";
import heroImage from "@/assets/images/hero/hero.webp";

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
      // Always on a dark photo: the hero uses the dark theme's tokens in both themes (gold accent, light text)
      className="dark relative isolate overflow-hidden bg-background text-foreground"
    >
      <ExportedImage
        src={heroImage}
        alt={t("imageAlt")}
        fill
        preload
        // LCP element: fetch before other images (preload alone requests it at low priority)
        fetchPriority="high"
        placeholder="blur"
        sizes="100vw"
        className="-z-20 object-cover object-[70%_center]"
      />
      {/* Overlay keeps the light text above WCAG AA contrast regardless of theme */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-background/80 lg:bg-transparent lg:bg-linear-90 lg:from-background/95 lg:via-background/85 lg:via-45% lg:to-background/25"
      />

      <div className="mx-auto max-w-7xl px-4 pt-20 pb-12 sm:px-6 sm:pt-28 lg:px-8 lg:pt-36 lg:pb-16">
        <div className="max-w-2xl">
          <p className="mb-5 flex items-center gap-3 text-sm font-semibold tracking-[0.18em] text-gold uppercase">
            <span aria-hidden className="h-px w-10 bg-gold" />
            {t("eyebrow")}
          </p>
          <h1 id="hero-title" className="text-4xl leading-[1.1] font-extrabold sm:text-5xl lg:text-6xl">
            {t("title")}
          </h1>
          <p className="mt-6 text-lg text-pretty text-foreground/85 sm:text-xl">{t("subtitle")}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" className="h-12 px-6 text-base">
              <a href="#offer">
                {t("ctaOffer")}
                <ArrowRightIcon aria-hidden />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline-primary" className="h-12 px-6 text-base">
              <a href="#contact">{t("ctaContact")}</a>
            </Button>
          </div>
        </div>

        <ul
          aria-label={t("highlightsLabel")}
          className="mt-16 grid grid-cols-1 gap-x-6 gap-y-4 border-t border-foreground/20 pt-8 text-sm font-medium text-foreground/90 min-[420px]:grid-cols-2 lg:mt-24 lg:grid-cols-5"
        >
          {highlights.map(({ key, icon: Icon }) => (
            <li key={key} className="flex items-center gap-3">
              <Icon aria-hidden className="size-5 shrink-0 text-gold" />
              {t(`highlights.${key}`)}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
