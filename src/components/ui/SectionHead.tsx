import type { ReactNode } from "react";

// A section heading: a numbered typewriter label above a wide title.
type SectionHeadProps = {
  index?: string;
  kicker: string;
  title: string;
  id: string;
  children?: ReactNode;
  className?: string;
};

export default function SectionHead({
  index,
  kicker,
  title,
  id,
  children,
  className = "",
}: SectionHeadProps) {
  return (
    <div className={`section-head ${className}`} data-reveal>
      <p className="section-head__kicker mono">
        {index && <span className="section-head__index">{index}</span>}
        {kicker}
      </p>
      <h2 className="section-head__title" id={id}>
        {title}
      </h2>
      {children && <div className="section-head__text">{children}</div>}
    </div>
  );
}
