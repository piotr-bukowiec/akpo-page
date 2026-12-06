import {
  BlindsIcon,
  Building2Icon,
  CalculatorIcon,
  CogIcon,
  FileTextIcon,
  type LucideIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  SmartphoneIcon,
  UsersIcon,
  WrenchIcon,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { CopyButton } from "@/components/shared/copy-button";
import { Flag } from "@/components/shared/flag";
import { Section } from "@/components/shared/section";
import { SectionHeader } from "@/components/shared/section-header";
import { SocialLinks } from "@/components/shared/social-links";
import { company, contactsForLocale, type ContactGroup } from "@/config/company";
import { formatPhone } from "@/lib/phone";
import { linkClass } from "@/lib/styles";
import { cn } from "@/lib/utils";
import { ContactCard } from "./contact-card";

const icons: Record<ContactGroup["id"], LucideIcon> = {
  poland: Building2Icon,
  france: Building2Icon,
  quotes: FileTextIcon,
  technical: WrenchIcon,
  shading: BlindsIcon,
  cnc: CogIcon,
  accounting: CalculatorIcon,
};

/** One contact row: padding (not margin) between rows, so neighbouring hover areas touch but never overlap. */
const rowClass = "group/copy flex items-center gap-1 py-[3px]";

function ContactDetails({ group }: { group: ContactGroup }) {
  const t = useTranslations();
  return (
    <div className="space-y-3 text-sm">
      {group.phones.length > 0 && (
        <ul aria-label={t("contact.phones")}>
          {group.phones.map((phone) => {
            const { display, href, kind } = formatPhone(phone);
            const Icon = kind === "mobile" ? SmartphoneIcon : PhoneIcon;
            const ext = phone.ext ? t("common.ext", { ext: phone.ext }) : undefined;
            return (
              <li key={href} className={rowClass}>
                <a href={href} className={cn(linkClass, "inline-flex items-center gap-2 tabular-nums")}>
                  <Icon aria-hidden className="size-4 shrink-0 text-muted-foreground" />
                  <span>
                    {display}
                    {ext && <span className="text-muted-foreground"> {ext}</span>}
                  </span>
                </a>
                <CopyButton value={ext ? `${display} ${ext}` : display} className="-my-1" />
              </li>
            );
          })}
        </ul>
      )}
      {group.emails.length > 0 && (
        <ul aria-label={t("contact.emails")}>
          {group.emails.map((email) => (
            <li key={email} className={rowClass}>
              <a href={`mailto:${email}`} className={cn(linkClass, "inline-flex min-w-0 items-center gap-2 break-all")}>
                <MailIcon aria-hidden className="size-4 shrink-0" />
                {email}
              </a>
              <CopyButton value={email} className="-my-1" />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function Contact() {
  const t = useTranslations();
  const locale = useLocale();
  const entries = contactsForLocale(locale);
  const countries = entries.filter(({ group }) => group.country);
  const departments = entries.filter(({ group }) => !group.country);
  const { address } = company;

  return (
    <Section id="contact" labelledBy="contact-title">
      <SectionHeader
        id="contact-title"
        eyebrow={t("contact.eyebrow")}
        title={t("contact.title")}
        description={t("contact.description")}
      />

      <ul className="grid gap-6 md:grid-cols-2">
        {countries.map(({ group, highlighted }) => (
          <li key={group.id}>
            <ContactCard
              icon={icons[group.id]}
              country={group.country}
              highlighted={highlighted}
              highlightLabel={t("contact.highlighted")}
              title={
                <span className="flex items-center gap-2.5">
                  {group.country && <Flag code={group.country} />}
                  {t(`contact.groups.${group.id}.title`)}
                </span>
              }
              description={t(`contact.groups.${group.id}.description`)}
            >
              <ContactDetails group={group} />
            </ContactCard>
          </li>
        ))}
      </ul>

      <ul className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {departments.map(({ group }) => (
          <li key={group.id}>
            <ContactCard
              icon={icons[group.id]}
              title={t(`contact.groups.${group.id}.title`)}
              description={t(`contact.groups.${group.id}.description`)}
            >
              <ContactDetails group={group} />
            </ContactCard>
          </li>
        ))}
        <li>
          <ContactCard icon={MapPinIcon} title={t("contact.address.title")}>
            <address className="group/copy text-sm not-italic">
              <p className="font-medium">{company.legalName}</p>
              <p>{address.street}</p>
              <p className="flex items-center gap-1">
                {address.postalCode} {address.city}
                <CopyButton
                  value={[company.legalName, address.street, `${address.postalCode} ${address.city}`].join("\n")}
                  className="-my-1"
                />
              </p>
            </address>
            <a
              href={company.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t("contact.address.openMapLabel", { newTab: t("common.opensInNewTab") })}
              className={cn(linkClass, "mt-3 inline-flex items-center gap-2 text-sm")}
            >
              <MapPinIcon aria-hidden className="size-4" />
              {t("contact.address.openMap")}
            </a>
          </ContactCard>
        </li>
      </ul>

      <div className="mt-6 flex flex-col gap-4 rounded-xl border bg-surface p-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-4">
          <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <UsersIcon aria-hidden className="size-5" />
          </span>
          <div>
            <h3 className="text-lg font-bold">{t("contact.social.title")}</h3>
            <p className="text-sm text-muted-foreground">{t("contact.social.description")}</p>
          </div>
        </div>
        <SocialLinks size="lg" />
      </div>
    </Section>
  );
}
