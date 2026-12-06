import Image, { type ImageProps } from "next/image";
import { imageMeta, type ImagePath } from "@/data/images.generated";

type AppImageProps = Omit<ImageProps, "src" | "width" | "height" | "placeholder" | "blurDataURL"> & {
  src: ImagePath;
  /** Fill the parent (which must be positioned) instead of using intrinsic size. */
  fill?: boolean;
  blur?: boolean;
};

/**
 * next/image with intrinsic size and blur placeholder taken from the generated
 * image manifest (scripts/prepare-images.ts). `sizes` is required on purpose.
 */
export function AppImage({ src, fill, blur = true, alt, sizes, ...props }: AppImageProps & { sizes: string }) {
  const meta = imageMeta[src];
  return (
    <Image
      src={src}
      alt={alt}
      sizes={sizes}
      {...(fill ? { fill: true } : { width: meta.width, height: meta.height })}
      {...(blur ? { placeholder: "blur" as const, blurDataURL: meta.blurDataURL } : {})}
      {...props}
    />
  );
}
