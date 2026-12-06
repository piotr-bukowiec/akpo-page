import { ArrowRightIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { CardCarousel } from "@/components/shared/card-carousel";
import { Section } from "@/components/shared/section";
import { SectionHeader } from "@/components/shared/section-header";
import { services } from "@/data/services";
import { ServiceCard } from "./service-card";

export function Offer() {
  const t = useTranslations("offer");

  const cta = (
    <div className="flex h-full flex-col justify-center rounded-xl bg-primary p-8 text-primary-foreground">
      <h3 className="text-2xl font-bold">{t("ctaTitle")}</h3>
      <p className="mt-3 text-pretty opacity-90">{t("ctaText")}</p>
      <Button asChild variant="secondary" size="lg" className="mt-6 h-11 self-start">
        <a href="#contact">
          {t("ctaButton")}
          <ArrowRightIcon aria-hidden />
        </a>
      </Button>
    </div>
  );

  return (
    <Section id="offer" tone="muted" labelledBy="offer-title">
      <SectionHeader id="offer-title" eyebrow={t("eyebrow")} title={t("title")} description={t("description")} />

      {/* Below md: swipeable carousel. Both layouts are server-rendered and toggled with CSS
          (display:none hides the other from assistive tech too), so there's no layout shift. */}
      <CardCarousel label={t("carouselLabel")} className="md:hidden">
        {services.map((service) => (
          <ServiceCard key={service.id} service={service} />
        ))}
        {cta}
      </CardCarousel>

      <ul className="hidden gap-6 md:grid md:grid-cols-2 lg:grid-cols-3">
        {services.map((service, i) => (
          <li key={service.id} className={i === 0 ? "md:col-span-2" : undefined}>
            <ServiceCard service={service} featured={i === 0} />
          </li>
        ))}
        <li className="md:col-span-2 lg:col-span-1">{cta}</li>
      </ul>
    </Section>
  );
}
