import { useTranslations } from "next-intl";
import type { IconType } from "react-icons";
// LinkedIn was removed from Simple Icons at the brand's request, so it comes from Font Awesome.
import { FaLinkedin } from "react-icons/fa6";
import { SiFacebook, SiInstagram } from "react-icons/si";
import { company, type SocialProfile } from "@/config/company";
import { cn } from "@/lib/utils";

const icons: Record<SocialProfile["id"], IconType> = {
  facebook: SiFacebook,
  instagram: SiInstagram,
  linkedin: FaLinkedin,
};

export function SocialLinks({ className, size = "md" }: { className?: string; size?: "md" | "lg" }) {
  const t = useTranslations();
  return (
    <ul className={cn("flex flex-wrap gap-2", className)}>
      {company.social.map(({ id, name, url }) => {
        const Icon = icons[id];
        return (
          <li key={id}>
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t("contact.social.profileLabel", { name, newTab: t("common.opensInNewTab") })}
              className={cn(
                "inline-flex items-center justify-center rounded-full border bg-background text-muted-foreground transition-colors hover:border-primary hover:text-primary",
                size === "md" ? "size-10" : "size-12",
              )}
            >
              <Icon aria-hidden className={size === "md" ? "size-[18px]" : "size-5"} />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
