import { ArrowRightIcon, CheckIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { AppImage } from "@/components/shared/app-image";
import type { Service } from "@/data/services";
import { cn } from "@/lib/utils";

export function ServiceCard({ service, featured = false }: { service: Service; featured?: boolean }) {
  const t = useTranslations("offer");
  // Keys below are composed from service.id/features, which data/services.ts type-checks against messages.
  const tk = t as unknown as (key: string) => string;
  const key = `items.${service.id}`;

  return (
    <Card
      className={cn(
        "group h-full gap-0 overflow-hidden py-0 transition-shadow hover:shadow-lg",
        featured && "lg:grid lg:grid-cols-2",
      )}
    >
      <div className={cn("relative aspect-[2/1] overflow-hidden", featured && "lg:aspect-auto lg:h-full")}>
        <AppImage
          src={service.image}
          alt={tk(`${key}.imageAlt`)}
          fill
          sizes={
            featured
              ? "(min-width: 1024px) 40vw, (min-width: 640px) 100vw, 100vw"
              : "(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
          }
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
      </div>
      <div className="flex flex-col py-6">
        <CardHeader>
          <CardTitle className={cn("font-heading text-xl font-bold", featured && "lg:text-2xl")}>
            {tk(`${key}.title`)}
          </CardTitle>
          <CardDescription className="text-base text-pretty">{tk(`${key}.description`)}</CardDescription>
        </CardHeader>
        <CardContent className="mt-5 flex flex-1 flex-col">
          <ul className="space-y-2 text-sm">
            {service.features.map((feature) => (
              <li key={String(feature)} className="flex gap-2.5">
                <CheckIcon aria-hidden className="mt-0.5 size-4 shrink-0 text-gold" />
                <span>{tk(`${key}.features.${String(feature)}`)}</span>
              </li>
            ))}
          </ul>
          {service.catalog && (
            <a
              href="#catalogs"
              className="mt-6 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-primary underline-offset-4 hover:underline"
            >
              {t("catalogLink")}
              <ArrowRightIcon aria-hidden className="size-4" />
            </a>
          )}
        </CardContent>
      </div>
    </Card>
  );
}
