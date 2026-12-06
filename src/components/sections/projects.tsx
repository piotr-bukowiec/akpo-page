import { useTranslations } from "next-intl";
import { Section } from "@/components/shared/section";
import { SectionHeader } from "@/components/shared/section-header";
import { imageMeta } from "@/data/images.generated";
import { projects } from "@/data/projects";
import { Gallery, type GallerySlide } from "./gallery";

export function Projects() {
  const t = useTranslations("projectsSection");
  const tp = useTranslations("projects");
  const tc = useTranslations("common");
  const tl = useTranslations("common.lightbox");

  // Texts are resolved on the server; the client gallery only receives strings.
  const slides: GallerySlide[] = projects.flatMap((project) =>
    project.images.map((image, i) => ({
      ...imageMeta[image.src],
      src: image.src,
      alt: tp(image.altKey),
      title: tp(project.titleKey),
      description: project.descriptionKey ? tp(project.descriptionKey) : undefined,
      counter: tl("counter", { current: i + 1, total: project.images.length }),
    })),
  );

  return (
    <Section id="projects" labelledBy="projects-title">
      <SectionHeader id="projects-title" eyebrow={t("eyebrow")} title={t("title")} description={t("description")} />
      <Gallery
        slides={slides}
        labels={{
          region: t("title"),
          previous: tl("previous"),
          next: tl("next"),
          close: tc("close"),
          enlarge: slides.map((s) => tl("enlarge", { alt: s.alt })),
        }}
      />
    </Section>
  );
}
