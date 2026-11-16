import type { ReactNode } from "react";

export type Spec = { label: string; value: ReactNode };
type SpecTableProps = { specs: Spec[]; caption?: string; className?: string };

// A datasheet: label on the left in typewriter type, value on the right,
// each row on a ruled line.
export default function SpecTable({
  specs,
  caption,
  className = "",
}: SpecTableProps) {
  return (
    <dl className={`spec ${className}`} aria-label={caption}>
      {specs.map((spec) => (
        <div key={spec.label}>
          <dt className="mono">{spec.label}</dt>
          <dd>{spec.value}</dd>
        </div>
      ))}
    </dl>
  );
}
