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
    <article className="flex flex-col overflow-hidden rounded-xl border bg-card sm:flex-row sm:items-center">
      {/* Keep the cover's own landscape ratio so its printed title is never cropped */}
      <div className="relative aspect-[1.41] shrink-0 overflow-hidden sm:m-5 sm:mr-0 sm:w-56 sm:rounded-lg sm:shadow-md xl:w-64">
        <AppImage
          src={props.cover}
          alt={props.coverAlt}
          fill
          sizes="(min-width: 1280px) 256px, (min-width: 640px) 224px, 100vw"
          className="object-cover"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-bold">{props.title}</h3>
        <p className="mt-2 text-sm text-pretty text-muted-foreground">{props.description}</p>
        <p className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
          <FileTextIcon aria-hidden className="size-4 text-gold" />
          <span>{props.fileInfo}</span>
        </p>
        <p className="mt-1 text-sm text-muted-foreground">{props.languages}</p>
        <Button asChild className="mt-6 self-start">
          <a href={props.href} download aria-label={props.downloadLabel}>
            <DownloadIcon aria-hidden />
            {props.downloadText}
          </a>
        </Button>
      </div>
    </article>
  );
}
