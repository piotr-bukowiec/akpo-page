"use client";

import Image, { type ImageProps } from "next/image";
import { useSlideLoading } from "./card-carousel";

/**
 * next/image that loads eagerly when it sits in or next to the selected CardCarousel slide (see
 * useSlideLoading). Outside a carousel it behaves exactly like next/image.
 */
export function SlideImage({ alt, loading, ...props }: ImageProps) {
  const slideLoading = useSlideLoading();
  return <Image alt={alt} {...props} loading={slideLoading ?? loading} />;
}
