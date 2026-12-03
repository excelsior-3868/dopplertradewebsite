import type { ImgHTMLAttributes } from "react";

// Sizes must match what next.config.ts allows (Next's default image sizes).
type W = 128 | 256 | 384 | 640 | 828 | 1080 | 1200 | 1920;

/** Resized, WebP-converted copy of a CMS upload, made and cached by Next's image optimizer. */
export function optimized(url: string, w: W): string {
  return url.startsWith("/uploads/") ? `/_next/image?url=${encodeURIComponent(url)}&w=${w}&q=75` : url;
}

type Props = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "srcSet"> & {
  src: string;
  /** Widths to offer the browser; it picks the smallest one that is sharp enough for `sizes`. */
  widths?: W[];
  /** Above-the-fold image: loaded right away at high priority. */
  priority?: boolean;
};

export default function Img({ src, widths = [384, 640, 1080], sizes, priority, alt = "", ...rest }: Props) {
  const mid = widths[Math.min(1, widths.length - 1)];
  const many = widths.length > 1 && src.startsWith("/uploads/");
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      {...rest}
      alt={alt}
      src={optimized(src, mid)}
      srcSet={many ? widths.map((w) => `${optimized(src, w)} ${w}w`).join(", ") : undefined}
      sizes={many ? sizes : undefined}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      fetchPriority={priority ? "high" : undefined}
    />
  );
}
