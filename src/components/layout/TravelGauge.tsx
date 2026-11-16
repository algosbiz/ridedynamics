// A suspension travel gauge fixed to the right edge on wide screens.
// The red marker and the millimetre reading follow how far down the page
// the visitor has scrolled, like a shock moving through its stroke.
// It is decoration only, so screen readers skip it. The marker is moved
// by src/lib/motion.ts; without it (or with reduced motion) it simply
// rests at the top.
export default function TravelGauge() {
  return (
    <div className="travel" aria-hidden="true">
      <span className="travel__label mono">Travel</span>
      <span className="travel__scale">
        <span className="travel__marker" />
      </span>
      <span className="travel__value mono">
        <span data-travel-value>000</span> mm
      </span>
    </div>
  );
}
