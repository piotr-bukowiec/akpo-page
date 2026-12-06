import { CylinderIcon, FileTextIcon, LayersIcon, MailIcon, PaintRollerIcon, ZapIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { AppImage } from "@/components/shared/app-image";
import { CopyButton } from "@/components/shared/copy-button";
import { Section } from "@/components/shared/section";
import { SectionHeader } from "@/components/shared/section-header";
import { company } from "@/config/company";
import { LightboxGroup, LightboxTrigger } from "@/components/shared/lightbox";
import { imageMeta, type ImagePath } from "@/data/images.generated";
import { linkClass } from "@/lib/styles";
import { cn } from "@/lib/utils";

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
  const tc = useTranslations("common");
  const tl = useTranslations("common.lightbox");
  const emails = company.contacts.find((g) => g.id === "cnc")?.emails ?? [];

  // Texts are resolved on the server; the client lightbox only receives strings.
  const slides = images.map((key, i) => {
    const src = `/images/cnc/cnc-${i + 1}.webp` as ImagePath;
    return {
      ...imageMeta[src],
      src,
      alt: t(`images.${key}`),
      title: t("title"),
      counter: tl("counter", { current: i + 1, total: images.length }),
    };
  });
  const lightboxLabels = { region: t("title"), previous: tl("previous"), next: tl("next"), close: tc("close") };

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
          <ul className="mt-4">
            {emails.map((email) => (
              <li key={email} className="group/copy flex items-center gap-1 py-1">
                <a
                  href={`mailto:${email}`}
                  className={cn(linkClass, "inline-flex min-w-0 items-center gap-2 break-all")}
                >
                  <MailIcon aria-hidden className="size-4 shrink-0" />
                  {email}
                </a>
                <CopyButton value={email} className="-my-1" />
              </li>
            ))}
          </ul>
        </aside>
      </div>

      <LightboxGroup slides={slides} labels={lightboxLabels}>
        <ul className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {slides.map((slide, i) => (
            <li key={slide.src}>
              <LightboxTrigger
                index={i}
                label={tl("enlarge", { alt: slide.alt })}
                className="aspect-[1200/628] w-full overflow-hidden rounded-lg"
              >
                <AppImage
                  src={slide.src}
                  alt={slide.alt}
                  fill
                  sizes="(min-width: 1024px) 16vw, (min-width: 640px) 33vw, 50vw"
                  className="object-cover"
                />
              </LightboxTrigger>
            </li>
          ))}
        </ul>
      </LightboxGroup>
    </Section>
  );
}
