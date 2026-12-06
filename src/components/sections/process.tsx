import { CogIcon, MessagesSquareIcon, TruckIcon, WrenchIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { Section } from "@/components/shared/section";
import { SectionHeader } from "@/components/shared/section-header";
import { ProcessStep } from "./process-step";

const steps = [
  { key: "advice", icon: MessagesSquareIcon },
  { key: "production", icon: CogIcon },
  { key: "transport", icon: TruckIcon },
  { key: "installation", icon: WrenchIcon },
] as const;

export function Process() {
  const t = useTranslations("process");
  return (
    <Section id="process" tone="muted" labelledBy="process-title">
      <SectionHeader id="process-title" eyebrow={t("eyebrow")} title={t("title")} description={t("description")} />
      <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map(({ key, icon }, i) => (
          <ProcessStep
            key={key}
            number={i + 1}
            icon={icon}
            title={t(`steps.${key}.title`)}
            description={t(`steps.${key}.description`)}
            last={i === steps.length - 1}
          />
        ))}
      </ol>
    </Section>
  );
}
