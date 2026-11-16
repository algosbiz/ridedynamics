import ModelStage from "@/components/three/ModelStage";
import type { PageImage } from "@/types";

// The product pages' hero visual: the 3D part (or its still picture) on
// a drafting plate, framed by corner marks and a dimension line, like a
// figure on an engineering drawing.

type HeroStageProps = {
  name: "suspension" | "brake" | "lubricants";
  fallback: PageImage;
  label: string;
  figure: string; // the caption under the plate, e.g. "K-Tech"
  className?: string;
};

export default function HeroStage({
  name,
  fallback,
  label,
  figure,
  className = "",
}: HeroStageProps) {
  return (
    <div className={`plate ${className}`}>
      <span className="plate__corner plate__corner--tl" aria-hidden="true" />
      <span className="plate__corner plate__corner--tr" aria-hidden="true" />
      <span className="plate__corner plate__corner--bl" aria-hidden="true" />
      <span className="plate__corner plate__corner--br" aria-hidden="true" />
      <div className="plate__stage">
        <ModelStage
          name={name}
          fallback={fallback}
          label={label}
          preload
          className="absolute inset-0"
        />
      </div>
      <div className="plate__dim" data-dim aria-hidden="true">
        <span className="plate__dim-line" />
      </div>
      <p className="plate__caption mono" aria-hidden="true">
        <b>Fig. A</b> {figure}
      </p>
    </div>
  );
}
