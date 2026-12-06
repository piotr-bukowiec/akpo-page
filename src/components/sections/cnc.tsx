import { CylinderIcon, FileTextIcon, LayersIcon, MailIcon, PaintRollerIcon, ZapIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { AppImage } from "@/components/shared/app-image";
import { Section } from "@/components/shared/section";
import { SectionHeader } from "@/components/shared/section-header";
import { company } from "@/config/company";
import type { ImagePath } from "@/data/images.generated";

const capabilities = [
  { key: "rolling", icon: CylinderIcon },
  { key: "bending", icon: LayersIcon },
  { key: "laser", icon: ZapIcon },
  { key: "finishing", icon: PaintRollerIcon },
] as const;

const applications = ["facades", "glass", "ventilated", "windows", "architectural", "steel", "special"] as const;
const quoteItems = ["documentation", "drawing", "material", "quantity"] as const;
const images = ["cnc1", "cnc2", "cnc3", "cnc4", "cnc5", "cnc6"] as const;
const fileFormats = "PDF, DXF, DWG";

export function Cnc() {
  const t = useTranslations("cnc");
  const emails = company.contacts.find((g) => g.id === "cnc")?.emails ?? [];

  return (
    <Section id="cnc" labelledBy="cnc-title">
      <SectionHeader
        id="cnc-title"
        eyebrow={t("eyebrow")}
        title={t("title")}
        description={t("lead")}
        className="max-w-4xl"
      />

      {/* lg: row 1 = capabilities 2×2 | quote card (stretched to the grid's height), row 2 = applications */}
      <div className="grid gap-8 lg:grid-cols-[1.6fr_1fr]">
        <ul className="grid gap-4 sm:grid-cols-2 lg:col-start-1 lg:row-start-1">
          {capabilities.map(({ key, icon: Icon }) => (
            <li key={key} className="rounded-xl border bg-card p-5">
              <span className="mb-4 inline-flex size-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Icon aria-hidden className="size-5" />
              </span>
              <h3 className="text-lg font-bold">{t(`capabilities.${key}.title`)}</h3>
              <p className="mt-2 text-sm text-pretty text-muted-foreground">{t(`capabilities.${key}.description`)}</p>
            </li>
          ))}
        </ul>
        <div className="lg:col-start-1 lg:row-start-2">
          <h3 className="mb-3 text-sm font-semibold">{t("applicationsTitle")}</h3>
          <ul className="flex flex-wrap gap-2">
            {applications.map((key) => (
              <li key={key} className="rounded-full border bg-surface px-3 py-1 text-sm">
                {t(`applications.${key}`)}
              </li>
            ))}
          </ul>
        </div>

        <aside
          aria-labelledby="cnc-quote-title"
          className="rounded-xl border-2 border-gold-soft/50 bg-surface p-6 sm:p-8 lg:col-start-2 lg:row-start-1"
        >
          <h3 id="cnc-quote-title" className="flex items-center gap-2 text-xl font-bold">
            <FileTextIcon aria-hidden className="size-5 text-gold" />
            {t("quote.title")}
          </h3>
          <p className="mt-3 text-muted-foreground">{t("quote.intro")}</p>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-sm marker:text-gold">
            {quoteItems.map((key) => (
              <li key={key}>{t(`quote.items.${key}`)}</li>
            ))}
          </ul>
          <p className="mt-4 text-sm font-medium">{t("quote.formats", { formats: fileFormats })}</p>
          <ul className="mt-5 space-y-2">
            {emails.map((email) => (
              <li key={email}>
                <a
                  href={`mailto:${email}`}
                  className="inline-flex items-center gap-2 font-semibold text-primary underline-offset-4 hover:underline"
                >
                  <MailIcon aria-hidden className="size-4" />
                  {email}
                </a>
              </li>
            ))}
          </ul>
        </aside>
      </div>

      <ul className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {images.map((key, i) => (
          <li key={key} className="relative aspect-[1200/628] overflow-hidden rounded-lg">
            <AppImage
              src={`/images/cnc/cnc-${i + 1}.webp` as ImagePath}
              alt={t(`images.${key}`)}
              fill
              sizes="(min-width: 1024px) 16vw, (min-width: 640px) 33vw, 50vw"
              className="object-cover"
            />
          </li>
        ))}
      </ul>
    </Section>
  );
}
