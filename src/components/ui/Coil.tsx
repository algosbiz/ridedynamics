// The small red coil from the logo, drawn in CSS (styles: .brand__coil).
// Used beside the wordmark in the header and the footer. Decoration only.
export default function Coil({ className = "" }: { className?: string }) {
  return (
    <span className={`brand__coil ${className}`} aria-hidden="true">
      <span />
      <span />
      <span />
      <span />
      <span />
    </span>
  );
}
