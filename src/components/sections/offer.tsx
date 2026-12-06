import { ArrowRightIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/shared/section";
import { SectionHeader } from "@/components/shared/section-header";
import { services } from "@/data/services";
import { ServiceCard } from "./service-card";

export function Offer() {
  const t = useTranslations("offer");

  return (
    <Section id="offer" tone="muted" labelledBy="offer-title">
      <SectionHeader id="offer-title" eyebrow={t("eyebrow")} title={t("title")} description={t("description")} />
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service, i) => (
          <li key={service.id} className={i === 0 ? "sm:col-span-2" : undefined}>
            <ServiceCard service={service} featured={i === 0} />
          </li>
        ))}
        <li className="sm:col-span-2 lg:col-span-1">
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
        </li>
      </ul>
    </Section>
  );
}
