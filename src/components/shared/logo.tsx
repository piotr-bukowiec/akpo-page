import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import { AppImage } from "./app-image";

/**
 * The only logo available is a 312×73 raster (navy on transparent).
 * In dark mode it is rendered as a white monochrome version via CSS filters.
 */
/** `eager`: above the fold (navbar) – load immediately, without competing with the hero's preload. */
export function Logo({ className, eager }: { className?: string; eager?: boolean }) {
  const t = useTranslations("common");
  return (
    <AppImage
      src="/images/brand/logo.webp"
      alt={t("logoAlt")}
      sizes="160px"
      blur={false}
      loading={eager ? "eager" : undefined}
      className={cn("h-9 w-auto dark:brightness-0 dark:invert", className)}
    />
  );
}
