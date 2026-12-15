"use client";
import Image from "components/Image";
import cn from "helpers/cn";
import type { StaticImageData } from "next/image";
import { type ComponentProps, useState } from "react";

interface ImageZoomableProps
  extends Omit<ComponentProps<typeof Image>, "src" | "width" | "height"> {
  /** Static import, so the aspect ratio is known to compute the animated width */
  src: StaticImageData;
  height: number;
  zoom: number;
}

const ImageZoomable = ({
  src,
  height,
  zoom,
  className,
  ...props
}: ImageZoomableProps) => {
  const [zoomed, setZoomed] = useState(false);
  const width = Math.round((height * src.width) / src.height);

  return (
    <button
      type="button"
      aria-pressed={zoomed}
      aria-label={zoomed ? "Réduire l'image" : "Agrandir l'image"}
      className={cn(
        "max-w-full",
        zoomed ? "cursor-zoom-out" : "cursor-zoom-in",
      )}
      onClick={() => setZoomed((prev) => !prev)}
    >
      <Image
        {...props}
        src={src}
        // Intrinsic size = zoomed size: next/image picks a srcset sharp enough once zoomed,
        // and toggling never swaps the file
        height={height * zoom}
        // A pixel width on both ends is what lets CSS interpolate; height follows via h-auto
        style={{ width: zoomed ? width * zoom : width }}
        className={cn(
          "h-auto max-w-full motion-safe:transition-[width] motion-safe:duration-300 motion-safe:ease-out",
          className,
        )}
      />
    </button>
  );
};

export default ImageZoomable;
