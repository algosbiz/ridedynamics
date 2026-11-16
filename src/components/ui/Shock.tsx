// The coil-over shock from the Ride Dynamics logo, drawn in CSS: two grey
// mounting eyes, a damper rod and slanted red coils. src/lib/motion.ts
// compresses it as the page scrolls and lets it rebound on load. Without
// that script it simply sits fully extended. Decoration only.

type ShockProps = {
  coils?: number;
  className?: string;
};

export default function Shock({ coils = 11, className = "" }: ShockProps) {
  return (
    <div className={`shock ${className}`} data-shock aria-hidden="true">
      <span className="shock__eye shock__eye--left" />
      <span className="shock__rod" />
      <span className="shock__coils">
        {Array.from({ length: coils }, (_, index) => (
          <span key={index} />
        ))}
      </span>
      <span className="shock__body" />
      <span className="shock__eye shock__eye--right" />
    </div>
  );
}
