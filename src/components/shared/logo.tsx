import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import { AppImage } from "./app-image";

/**
 * The only logo available is a 312×73 raster (navy on transparent).
 * In dark mode it is rendered as a white monochrome version via CSS filters.
 */
export function Logo({ className, priority }: { className?: string; priority?: boolean }) {
  const t = useTranslations("common");
  return (
    <AppImage
      src="/images/brand/logo.webp"
      alt={t("logoAlt")}
      sizes="160px"
      blur={false}
      priority={priority}
      className={cn("h-9 w-auto dark:brightness-0 dark:invert", className)}
    />
  );
}
