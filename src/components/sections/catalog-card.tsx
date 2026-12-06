import { DownloadIcon, FileTextIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AppImage } from "@/components/shared/app-image";
import type { ImagePath } from "@/data/images.generated";

type CatalogCardProps = {
  title: string;
  description: string;
  cover: ImagePath;
  coverAlt: string;
  href: string;
  /** e.g. "PDF · 1.2 MB" */
  fileInfo: string;
  languages: string;
  downloadText: string;
  downloadLabel: string;
};

export function CatalogCard(props: CatalogCardProps) {
  return (
    // Mobile: compact horizontal card (thumbnail left, text and button right); sm+: large cover
    <article className="flex items-start gap-4 overflow-hidden rounded-xl border bg-card p-3 sm:items-center sm:gap-0 sm:p-0">
      {/* Keep the cover's own landscape ratio so its printed title is never cropped */}
      <div className="relative aspect-[1.41] w-28 shrink-0 overflow-hidden rounded-md shadow-sm sm:m-5 sm:mr-0 sm:w-56 sm:rounded-lg sm:shadow-md xl:w-64">
        <AppImage
          src={props.cover}
          alt={props.coverAlt}
          fill
          sizes="(min-width: 1280px) 256px, (min-width: 640px) 224px, 112px"
          className="object-cover"
        />
      </div>
      <div className="flex min-w-0 flex-1 flex-col sm:p-6">
        <h3 className="text-base font-bold sm:text-xl">{props.title}</h3>
        <p className="mt-2 hidden text-sm text-pretty text-muted-foreground sm:block">{props.description}</p>
        <p className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground sm:mt-4 sm:gap-2 sm:text-sm">
          <FileTextIcon aria-hidden className="size-3.5 shrink-0 text-gold sm:size-4" />
          <span>{props.fileInfo}</span>
        </p>
        <p className="mt-0.5 text-xs text-muted-foreground sm:mt-1 sm:text-sm">{props.languages}</p>
        <Button asChild className="mt-3 self-start sm:mt-6">
          <a href={props.href} download aria-label={props.downloadLabel}>
            <DownloadIcon aria-hidden />
            {props.downloadText}
          </a>
        </Button>
      </div>
    </article>
  );
}
