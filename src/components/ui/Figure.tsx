import Image from "next/image";
import type { PageImage } from "@/types";

// A photo pinned to the setup sheet: a white print with a strip of tape
// and a typewriter caption ("FIG. 03 Rebuilt shock"). The workshop photos are
// small files, so they are shown as prints rather than stretched full
// width. `tilt` gives the print a slight hand-placed angle.

type FigureProps = {
  image: PageImage;
  number: number;
  sizes: string;
  tilt?: number;
  caption?: string;
  className?: string;
  preload?: boolean;
};

export default function Figure({
  image,
  number,
  sizes,
  tilt = 0,
  caption,
  className = "",
  preload,
}: FigureProps) {
  return (
    <figure
      className={`print ${className}`}
      style={{ "--tilt": `${tilt}deg`, "--w": image.width } as React.CSSProperties}
      data-reveal
    >
      <span className="print__tape" aria-hidden="true" />
      <Image
        {...image}
        alt={image.alt}
        sizes={sizes}
        preload={preload}
      />
      <figcaption className="mono">
        <b>Fig. {String(number).padStart(2, "0")}</b> {caption ?? image.alt}
      </figcaption>
    </figure>
  );
}
