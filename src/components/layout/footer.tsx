import { getTranslations } from "next-intl/server";
import { Separator } from "@/components/ui/separator";
import { Logo } from "@/components/shared/logo";
import { SocialLinks } from "@/components/shared/social-links";
import { company } from "@/config/company";
import { sections } from "@/config/site";
import { currentYear } from "@/lib/year";

export async function Footer() {
  const t = await getTranslations();
  const year = await currentYear();
  const { address, registry } = company;
  const fullName = `${company.legalName} ${company.legalForm}`;

  const registryRows = [
    [t("footer.nip"), registry.nip],
    [t("footer.regon"), registry.regon],
    [t("footer.krs"), registry.krs],
    ...(registry.shareCapital ? [[t("footer.shareCapital"), registry.shareCapital]] : []),
  ];

  return (
    <footer className="border-t bg-surface">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-[1.4fr_1fr_1.4fr] lg:px-8">
        <div className="space-y-4">
          <Logo />
          <p className="max-w-xs text-sm text-muted-foreground">{t("footer.tagline")}</p>
          <div>
            <h2 className="mb-3 text-sm font-semibold">{t("footer.follow")}</h2>
            <SocialLinks />
          </div>
        </div>

        <nav aria-label={t("footer.navigation")}>
          <h2 className="mb-3 text-sm font-semibold">{t("footer.navigation")}</h2>
          <ul className="space-y-2 text-sm">
            {sections.map((id) => (
              <li key={id}>
                <a href={`#${id}`} className="rounded-sm text-muted-foreground transition-colors hover:text-foreground">
                  {t(`nav.${id}`)}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="sm:col-span-2 lg:col-span-1">
          <h2 className="mb-3 text-sm font-semibold">{t("footer.company")}</h2>
          <address className="space-y-1 text-sm text-muted-foreground not-italic">
            <p className="font-medium text-foreground">{fullName}</p>
            <p>{address.street}</p>
            <p>
              {address.postalCode} {address.city}
            </p>
          </address>
          <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-sm">
            {registryRows.map(([label, value]) => (
              <div key={label} className="contents">
                <dt className="text-muted-foreground">{label}</dt>
                <dd className="tabular-nums">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <Separator />
      <p className="mx-auto max-w-7xl px-4 py-6 text-center text-xs text-muted-foreground sm:px-6 lg:px-8">
        {t("footer.copyright", { year, name: fullName })}
      </p>
    </footer>
  );
}
