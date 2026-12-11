import { useTranslations } from "next-intl";
import ExportedImage from "next-image-export-optimizer";
import { partners } from "@/data/partners";

/**
 * Uniform-height logo grid: grayscale by default, full colour on hover/focus.
 * Dark mode: logos are inverted (navy → light) while idle; on hover the tile
 * turns white and shows the original colours.
 */
export function PartnerLogos() {
  const t = useTranslations("about");
  const newTab = useTranslations("common")("opensInNewTab");

  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
      {partners.map(({ name, url, logo }) => (
        <li key={name}>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t("partnerLink", { name, newTab })}
            className="group flex h-20 items-center justify-center rounded-xl border bg-card px-5 transition-colors duration-300 hover:border-primary/40 focus-visible:border-primary/40 dark:hover:bg-white dark:focus-visible:bg-white"
          >
            {logo ? (
              <ExportedImage
                src={logo}
                alt={t("partnerLogoAlt", { name })}
                sizes="160px"
                placeholder="empty"
                className="max-h-10 w-auto max-w-full object-contain opacity-70 grayscale transition duration-300 group-hover:opacity-100 group-hover:grayscale-0 group-focus-visible:opacity-100 group-focus-visible:grayscale-0 dark:opacity-80 dark:invert dark:group-hover:invert-0 dark:group-focus-visible:invert-0"
              />
            ) : (
              <span className="font-heading text-2xl font-bold tracking-tight text-muted-foreground transition-colors group-hover:text-[#002e6d] group-focus-visible:text-[#002e6d]">
                {name}
              </span>
            )}
          </a>
        </li>
      ))}
    </ul>
  );
}
