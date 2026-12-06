import { useTranslations } from "next-intl";
import { AppImage } from "@/components/shared/app-image";
import { LightboxGroup, LightboxTrigger } from "@/components/shared/lightbox";
import { Section } from "@/components/shared/section";
import { SectionHeader } from "@/components/shared/section-header";
import { imageMeta, type ImagePath } from "@/data/images.generated";
import { PartnerLogos } from "./partner-logos";

export function About() {
  const t = useTranslations("about");
  const tc = useTranslations("common");
  const tl = useTranslations("common.lightbox");
  const image: ImagePath = "/images/projects/12b.webp";
  const labels = { region: t("title"), previous: tl("previous"), next: tl("next"), close: tc("close") };

  return (
    <Section id="about" labelledBy="about-title">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeader id="about-title" eyebrow={t("eyebrow")} title={t("title")} className="mb-6 sm:mb-8" />
          <div className="space-y-5 text-pretty text-muted-foreground">
            <p className="text-lg text-foreground">{t("lead")}</p>
            <p>{t("body1")}</p>
            <p>{t("body2")}</p>
          </div>
        </div>
        <div className="relative">
          <div
            aria-hidden
            className="absolute -right-3 -bottom-3 hidden h-full w-full rounded-2xl border-2 border-gold-soft/60 sm:block"
          />
          <LightboxGroup
            slides={[{ ...imageMeta[image], src: image, alt: t("imageAlt"), title: t("title") }]}
            labels={labels}
          >
            <LightboxTrigger
              index={0}
              label={tl("enlarge", { alt: t("imageAlt") })}
              className="w-full overflow-hidden rounded-2xl shadow-xl"
            >
              <AppImage
                src={image}
                alt={t("imageAlt")}
                sizes="(min-width: 1280px) 600px, (min-width: 1024px) 50vw, 100vw"
                className="block aspect-[4/3] w-full object-cover"
              />
            </LightboxTrigger>
          </LightboxGroup>
        </div>
      </div>

      <div className="mt-20">
        <h3 className="text-xl font-bold">{t("partnersTitle")}</h3>
        <p className="mt-2 mb-6 text-muted-foreground">{t("partnersDescription")}</p>
        <PartnerLogos />
      </div>
    </Section>
  );
}
