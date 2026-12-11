"use client";

import ExportedImage, { type ExportedImageProps } from "next-image-export-optimizer";
import { useSlideLoading } from "./card-carousel";

/**
 * ExportedImage (build-time optimised next/image) that loads eagerly when it sits in or next to the selected CardCarousel slide (see
 * useSlideLoading). Outside a carousel it behaves exactly like ExportedImage.
 */
export function SlideImage({ alt, loading, ...props }: ExportedImageProps) {
  const slideLoading = useSlideLoading();
  return <ExportedImage alt={alt} {...props} loading={slideLoading ?? loading} />;
}
